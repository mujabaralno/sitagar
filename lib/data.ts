/**
 * LAPISAN PENGAMBILAN DATA — satu-satunya pintu data untuk komponen.
 *
 * Komponen HANYA boleh mengimport fungsi dari file ini, BUKAN dari `lib/mock/*`.
 *
 * Semua fungsi sengaja `async` (mengembalikan Promise) agar saat migrasi ke
 * Supabase nanti cukup mengganti isi fungsi dengan query database — signature
 * dan cara pemanggilan di komponen tidak perlu berubah. Contoh:
 *
 *   // Sekarang (mock):
 *   return clone(destinasi);
 *
 *   // Nanti (Supabase):
 *   const { data } = await supabase.from("destinations").select("*");
 *   return data ?? [];
 */

import { createClient } from "@/lib/supabase/server";
import type {
  DestinasiCard,
  DestinasiDetail,
  DestinasiPopuler,
  Fasilitas,
  Kategori,
  MasterItem,
  Profile,
  StatistikSistem,
} from "@/src/types";

/** Salin agar pemanggil tidak bisa memutasi data sumber (meniru DB). */
function clone<T>(value: T): T {
  return structuredClone(value);
}

// ─── Kategori ───────────────────────────────────────────────────────────────

export async function getKategori(): Promise<Kategori[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("categories").select("*");
  if (error) throw error;
  return clone((data ?? []).map((d) => ({
    id: d.id,
    nama: d.nama,
    ikon: d.ikon,
  })));
}

export async function getKategoriById(id: string): Promise<Kategori | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("categories").select("*").eq("id", id).single();
  if (error || !data) return null;
  return clone({
    id: data.id,
    nama: data.nama,
    ikon: data.ikon,
  });
}

// ─── Fasilitas ──────────────────────────────────────────────────────────────

export async function getFasilitas(): Promise<Fasilitas[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("facilities").select("*");
  if (error) throw error;
  return clone((data ?? []).map((d) => ({
    id: d.id,
    nama: d.nama,
    ikon: d.ikon,
  })));
}

export async function getFasilitasById(id: string): Promise<Fasilitas | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("facilities").select("*").eq("id", id).single();
  if (error || !data) return null;
  return clone({
    id: data.id,
    nama: data.nama,
    ikon: data.ikon,
  });
}

/** Kategori beserta jumlah destinasi yang memakainya. */
export async function getKategoriTerpakai(): Promise<MasterItem[]> {
  const supabase = await createClient();
  const { data: cats } = await supabase.from("categories").select("*");
  const { data: dests } = await supabase.from("destinations").select("category_id");

  const hitung = new Map<string, number>();
  for (const d of dests ?? []) {
    hitung.set(d.category_id, (hitung.get(d.category_id) ?? 0) + 1);
  }
  return clone(
    (cats ?? []).map((k): MasterItem => ({ id: k.id, nama: k.nama, ikon: k.ikon, jumlah: hitung.get(k.id) ?? 0 })),
  );
}

/** Fasilitas beserta jumlah destinasi yang memakainya. */
export async function getFasilitasTerpakai(): Promise<MasterItem[]> {
  const supabase = await createClient();
  const { data: facs } = await supabase.from("facilities").select("*");
  const { data: dfs } = await supabase.from("destination_facilities").select("facility_id");

  const hitung = new Map<string, number>();
  for (const df of dfs ?? []) {
    hitung.set(df.facility_id, (hitung.get(df.facility_id) ?? 0) + 1);
  }
  return clone(
    (facs ?? []).map((f): MasterItem => ({ id: f.id, nama: f.nama, ikon: f.ikon, jumlah: hitung.get(f.id) ?? 0 })),
  );
}

// ─── Helper: map row Supabase → DestinasiCard ──────────────────────────────

interface DestinationRowWithCategory {
  id: string;
  nama: string;
  deskripsi: string;
  thumbnail_url: string;
  harga_tiket: number;
  jam_operasional: string;
  alamat: string;
  lat: number;
  lng: number;
  category_id: string;
  admin_id: string;
  created_at: string;
  categories: { id: string; nama: string; ikon: string } | null;
}

function rowToCard(d: DestinationRowWithCategory): DestinasiCard {
  return {
    id: d.id,
    nama: d.nama,
    deskripsi: d.deskripsi,
    thumbnailUrl: d.thumbnail_url,
    hargaTiket: d.harga_tiket,
    jamOperasional: d.jam_operasional,
    alamat: d.alamat,
    lat: d.lat,
    lng: d.lng,
    kategoriId: d.category_id,
    adminId: d.admin_id,
    createdAt: d.created_at,
    kategori: d.categories ?? { id: d.category_id, nama: "Tanpa Kategori", ikon: "map-pin" },
  };
}

// ─── Destinasi (publik) ─────────────────────────────────────────────────────

/** Semua destinasi (ringkas, untuk daftar/kartu). */
export async function getDestinasi(): Promise<DestinasiCard[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*, categories(id, nama, ikon)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return clone((data ?? []).map((d) => rowToCard(d as unknown as DestinationRowWithCategory)));
}

/** Satu destinasi lengkap dengan relasi (kategori, admin, fasilitas, foto, video). */
export async function getDestinasiById(id: string): Promise<DestinasiDetail | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("destinations")
    .select(`
      *,
      categories(id, nama, ikon),
      profiles!destinations_admin_id_fkey(id, nama, email),
      photos(id, url, caption),
      videos(id, url, judul),
      destination_facilities(facility_id, facilities(id, nama, ikon))
    `)
    .eq("id", id)
    .single();

  if (error || !data) return null;

  const d = data as Record<string, unknown>;
  const cat = d.categories as { id: string; nama: string; ikon: string } | null;
  const admin = d.profiles as { id: string; nama: string; email: string } | null;
  const photosRaw = (d.photos ?? []) as Array<{ id: string; url: string; caption: string; destination_id?: string }>;
  const videosRaw = (d.videos ?? []) as Array<{ id: string; url: string; judul: string; destination_id?: string }>;
  const dfRaw = (d.destination_facilities ?? []) as Array<{ facility_id: string; facilities: { id: string; nama: string; ikon: string } | null }>;

  return clone({
    id: d.id as string,
    nama: d.nama as string,
    deskripsi: d.deskripsi as string,
    thumbnailUrl: d.thumbnail_url as string,
    hargaTiket: d.harga_tiket as number,
    jamOperasional: d.jam_operasional as string,
    alamat: d.alamat as string,
    lat: d.lat as number,
    lng: d.lng as number,
    kategoriId: d.category_id as string,
    adminId: d.admin_id as string,
    createdAt: d.created_at as string,
    kategori: cat ?? { id: d.category_id as string, nama: "Tanpa Kategori", ikon: "map-pin" },
    admin: admin ?? { id: d.admin_id as string, nama: "Admin", email: "" },
    fasilitas: dfRaw
      .filter((df) => df.facilities !== null)
      .map((df) => df.facilities as Fasilitas),
    fotos: photosRaw.map((p) => ({
      id: p.id,
      destinasiId: id,
      url: p.url,
      caption: p.caption,
    })),
    videos: videosRaw.map((v) => ({
      id: v.id,
      destinasiId: id,
      url: v.url,
      judul: v.judul,
    })),
  });
}

/** Destinasi tertentu menurut kategori (untuk filter). */
export async function getDestinasiByKategori(kategoriId: string): Promise<DestinasiCard[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*, categories(id, nama, ikon)")
    .eq("category_id", kategoriId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return clone((data ?? []).map((d) => rowToCard(d as unknown as DestinationRowWithCategory)));
}

/** Destinasi unggulan untuk homepage (mengembalikan `limit` data teratas). */
export async function getDestinasiUnggulan(limit = 4): Promise<DestinasiCard[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*, categories(id, nama, ikon)")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return clone((data ?? []).map((d) => rowToCard(d as unknown as DestinationRowWithCategory)));
}

// ─── Destinasi (milik admin wisata) ─────────────────────────────────────────

/** Destinasi milik satu admin wisata tertentu. */
export async function getDestinasiByAdmin(adminId: string): Promise<DestinasiCard[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*, categories(id, nama, ikon)")
    .eq("admin_id", adminId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return clone((data ?? []).map((d) => rowToCard(d as unknown as DestinationRowWithCategory)));
}

// ─── Profiles / Pengguna ────────────────────────────────────────────────────

export async function getProfiles(): Promise<Profile[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("*");
  if (!data) return [];
  
  return clone(data.map((d) => ({
    id: d.id,
    nama: d.nama,
    email: d.email,
    role: d.role,
    statusPendaftaran: d.status_pendaftaran,
    createdAt: d.created_at,
  })));
}

export async function getProfileById(id: string): Promise<Profile | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("*").eq("id", id).single();
  if (!data) return null;
  
  return clone({
    id: data.id,
    nama: data.nama,
    email: data.email,
    role: data.role,
    statusPendaftaran: data.status_pendaftaran,
    createdAt: data.created_at,
  });
}

/** Semua admin wisata (untuk halaman kelola pengguna Super Admin). */
export async function getAdminWisata(): Promise<Profile[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", "admin_wisata");

  if (!data) return [];

  return clone(data.map((d) => ({
    id: d.id,
    nama: d.nama,
    email: d.email,
    role: d.role,
    statusPendaftaran: d.status_pendaftaran,
    createdAt: d.created_at,
  })));
}

/** Admin wisata yang masih menunggu persetujuan. */
export async function getAdminWisataPending(): Promise<Profile[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", "admin_wisata")
    .eq("status_pendaftaran", "pending");

  if (!data) return [];

  return clone(data.map((d) => ({
    id: d.id,
    nama: d.nama,
    email: d.email,
    role: d.role,
    statusPendaftaran: d.status_pendaftaran,
    createdAt: d.created_at,
  })));
}

// ─── Statistik Sistem (dashboard Super Admin) ───────────────────────────────

/** Destinasi diurutkan berdasarkan jumlah kunjungan (terpopuler dulu). */
export async function getDestinasiTerpopuler(
  limit?: number,
): Promise<DestinasiPopuler[]> {
  const supabase = await createClient();
  
  // Ambil semua destinasi dengan join kategori
  const { data: allDest } = await supabase
    .from("destinations")
    .select("*, categories(id, nama, ikon)");
  
  // Ambil semua view counts — grouped by destination
  const { data: views } = await supabase
    .from("destination_views")
    .select("destination_id");
  
  const hitung = new Map<string, number>();
  for (const v of views ?? []) {
    hitung.set(v.destination_id, (hitung.get(v.destination_id) ?? 0) + 1);
  }

  const hasil = (allDest ?? [])
    .map((d) => rowToCard(d as unknown as DestinationRowWithCategory))
    .map((d): DestinasiPopuler => ({
      destinasi: d,
      jumlahView: hitung.get(d.id) ?? 0,
    }))
    .sort((a, b) => b.jumlahView - a.jumlahView);

  return clone(typeof limit === "number" ? hasil.slice(0, limit) : hasil);
}

export async function getStatistikSistem(): Promise<StatistikSistem> {
  const supabase = await createClient();

  // Guard: Hanya super_admin yang boleh mengakses statistik ini
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "super_admin") throw new Error("Forbidden: Hanya Super Admin yang diizinkan mengakses statistik sistem.");

  const [destRes, adminRes, katRes, fasRes, viewRes, pendingRes, popRes] = await Promise.all([
    supabase.from("destinations").select("id", { count: "exact", head: true }),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "admin_wisata"),
    supabase.from("categories").select("id", { count: "exact", head: true }),
    supabase.from("facilities").select("id", { count: "exact", head: true }),
    supabase.from("destination_views").select("id", { count: "exact", head: true }),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "admin_wisata").eq("status_pendaftaran", "pending"),
    getDestinasiTerpopuler(1),
  ]);

  return {
    totalDestinasi: destRes.count ?? 0,
    totalAdminWisata: adminRes.count ?? 0,
    totalKategori: katRes.count ?? 0,
    totalFasilitas: fasRes.count ?? 0,
    totalKunjungan: viewRes.count ?? 0,
    adminPending: pendingRes.count ?? 0,
    ...(popRes.length > 0 && { destinasiTerpopuler: popRes[0] }),
  };
}
