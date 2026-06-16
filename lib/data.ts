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

import {
  destinasi,
  destinasiFasilitas,
  destinasiView,
  fasilitas,
  foto,
  kategori,
  profiles,
  video,
} from "@/lib/mock/data";
import type {
  Destinasi,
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
  return clone(kategori);
}

export async function getKategoriById(id: string): Promise<Kategori | null> {
  return clone(kategori.find((k) => k.id === id) ?? null);
}

// ─── Fasilitas ──────────────────────────────────────────────────────────────

export async function getFasilitas(): Promise<Fasilitas[]> {
  return clone(fasilitas);
}

export async function getFasilitasById(id: string): Promise<Fasilitas | null> {
  return clone(fasilitas.find((f) => f.id === id) ?? null);
}

/** Kategori beserta jumlah destinasi yang memakainya. */
export async function getKategoriTerpakai(): Promise<MasterItem[]> {
  const hitung = new Map<string, number>();
  for (const d of destinasi) {
    hitung.set(d.kategoriId, (hitung.get(d.kategoriId) ?? 0) + 1);
  }
  return clone(
    kategori.map((k): MasterItem => ({ ...k, jumlah: hitung.get(k.id) ?? 0 })),
  );
}

/** Fasilitas beserta jumlah destinasi yang memakainya. */
export async function getFasilitasTerpakai(): Promise<MasterItem[]> {
  const hitung = new Map<string, number>();
  for (const df of destinasiFasilitas) {
    hitung.set(df.fasilitasId, (hitung.get(df.fasilitasId) ?? 0) + 1);
  }
  return clone(
    fasilitas.map((f): MasterItem => ({ ...f, jumlah: hitung.get(f.id) ?? 0 })),
  );
}

// ─── Helper internal: rakit DestinasiCard / DestinasiDetail ─────────────────

function toCard(d: Destinasi): DestinasiCard {
  const kat = kategori.find((k) => k.id === d.kategoriId);
  if (!kat) {
    throw new Error(`Kategori "${d.kategoriId}" untuk destinasi "${d.id}" tidak ditemukan.`);
  }
  return { ...d, kategori: kat };
}

function toDetail(d: Destinasi): DestinasiDetail {
  const kat = kategori.find((k) => k.id === d.kategoriId);
  if (!kat) {
    throw new Error(`Kategori "${d.kategoriId}" untuk destinasi "${d.id}" tidak ditemukan.`);
  }
  const adminProfile = profiles.find((p) => p.id === d.adminId);
  if (!adminProfile) {
    throw new Error(`Admin "${d.adminId}" untuk destinasi "${d.id}" tidak ditemukan.`);
  }
  const fasilitasIds = destinasiFasilitas
    .filter((df) => df.destinasiId === d.id)
    .map((df) => df.fasilitasId);

  return {
    ...d,
    kategori: kat,
    admin: { id: adminProfile.id, nama: adminProfile.nama, email: adminProfile.email },
    fasilitas: fasilitas.filter((f) => fasilitasIds.includes(f.id)),
    fotos: foto.filter((ft) => ft.destinasiId === d.id),
    videos: video.filter((v) => v.destinasiId === d.id),
  };
}

// ─── Destinasi (publik) ─────────────────────────────────────────────────────

/** Semua destinasi (ringkas, untuk daftar/kartu). */
export async function getDestinasi(): Promise<DestinasiCard[]> {
  return clone(destinasi.map(toCard));
}

/** Satu destinasi lengkap dengan relasi (kategori, admin, fasilitas, foto, video). */
export async function getDestinasiById(id: string): Promise<DestinasiDetail | null> {
  const found = destinasi.find((d) => d.id === id);
  return found ? clone(toDetail(found)) : null;
}

/** Destinasi tertentu menurut kategori (untuk filter). */
export async function getDestinasiByKategori(kategoriId: string): Promise<DestinasiCard[]> {
  return clone(destinasi.filter((d) => d.kategoriId === kategoriId).map(toCard));
}

/** Destinasi unggulan untuk homepage (mengembalikan `limit` data teratas). */
export async function getDestinasiUnggulan(limit = 4): Promise<DestinasiCard[]> {
  return clone(destinasi.slice(0, limit).map(toCard));
}

// ─── Destinasi (milik admin wisata) ─────────────────────────────────────────

/** Destinasi milik satu admin wisata tertentu. */
export async function getDestinasiByAdmin(adminId: string): Promise<DestinasiCard[]> {
  return clone(destinasi.filter((d) => d.adminId === adminId).map(toCard));
}

// ─── Profiles / Pengguna ────────────────────────────────────────────────────

export async function getProfiles(): Promise<Profile[]> {
  return clone(profiles);
}

export async function getProfileById(id: string): Promise<Profile | null> {
  return clone(profiles.find((p) => p.id === id) ?? null);
}

/** Semua admin wisata (untuk halaman kelola pengguna Super Admin). */
export async function getAdminWisata(): Promise<Profile[]> {
  return clone(profiles.filter((p) => p.role === "admin_wisata"));
}

/** Admin wisata yang masih menunggu persetujuan. */
export async function getAdminWisataPending(): Promise<Profile[]> {
  return clone(
    profiles.filter((p) => p.role === "admin_wisata" && p.statusPendaftaran === "pending"),
  );
}

// ─── Statistik Sistem (dashboard Super Admin) ───────────────────────────────

/** Destinasi diurutkan berdasarkan jumlah kunjungan (terpopuler dulu). */
export async function getDestinasiTerpopuler(
  limit?: number,
): Promise<DestinasiPopuler[]> {
  const hitung = new Map<string, number>();
  for (const v of destinasiView) {
    hitung.set(v.destinasiId, (hitung.get(v.destinasiId) ?? 0) + 1);
  }

  const hasil = destinasi
    .map(toCard)
    .map((d): DestinasiPopuler => ({
      destinasi: d,
      jumlahView: hitung.get(d.id) ?? 0,
    }))
    .sort((a, b) => b.jumlahView - a.jumlahView);

  return clone(typeof limit === "number" ? hasil.slice(0, limit) : hasil);
}

export async function getStatistikSistem(): Promise<StatistikSistem> {
  return {
    totalDestinasi: destinasi.length,
    totalAdminWisata: profiles.filter((p) => p.role === "admin_wisata").length,
    totalKategori: kategori.length,
    totalKunjungan: destinasiView.length,
    adminPending: profiles.filter(
      (p) => p.role === "admin_wisata" && p.statusPendaftaran === "pending",
    ).length,
  };
}
