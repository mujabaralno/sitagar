// ─── Literal / Union Types ─────────────────────────────────────────────────

export type Role = "super_admin" | "admin_wisata" | "pengunjung";

export type StatusPendaftaran = "pending" | "approved" | "rejected";

// ─── Core Entities ──────────────────────────────────────────────────────────

/**
 * Merepresentasikan baris pada tabel `profiles`.
 * `email` disimpan di auth.users (Supabase); disertakan di sini untuk kebutuhan
 * prototipe (mock data & simulasi login).
 */
export interface Profile {
  id: string;
  nama: string;
  email: string;
  role: Role;
  statusPendaftaran: StatusPendaftaran;
  createdAt: string; // ISO 8601
}

/** Merepresentasikan baris pada tabel `categories`. */
export interface Kategori {
  id: string;
  nama: string;
  ikon: string; // nama ikon Lucide, mis. "mountain", "utensils"
}

/** Merepresentasikan baris pada tabel `facilities`. */
export interface Fasilitas {
  id: string;
  nama: string;
  ikon: string; // nama ikon Lucide, mis. "toilet", "car"
}

/** Merepresentasikan baris pada tabel `photos`. */
export interface Foto {
  id: string;
  destinasiId: string;
  url: string;
  caption: string;
}

/** Merepresentasikan baris pada tabel `videos`. */
export interface Video {
  id: string;
  destinasiId: string;
  url: string; // URL Cloudinary atau embed YouTube/Vimeo
  judul: string;
}

/** Merepresentasikan baris pada tabel `destinations`. */
export interface Destinasi {
  id: string;
  nama: string;
  deskripsi: string;
  thumbnailUrl: string;
  hargaTiket: number; // dalam Rupiah; 0 = gratis
  jamOperasional: string; // mis. "07.00–17.00 WIB"
  alamat: string;
  lat: number;
  lng: number;
  kategoriId: string;
  adminId: string; // FK → Profile.id (admin_wisata pemilik)
  createdAt: string; // ISO 8601
}

// ─── Pivot / Log Tables ─────────────────────────────────────────────────────

/** Tabel pivot `destination_facilities`. */
export interface DestinasiFasilitas {
  destinasiId: string;
  fasilitasId: string;
}

/** Tabel log `destination_views` (untuk statistik sistem). */
export interface DestinasiView {
  id: string;
  destinasiId: string;
  viewedAt: string; // ISO 8601
}

// ─── Joined / Enriched Types ────────────────────────────────────────────────

/**
 * Destinasi dengan relasi sudah di-join.
 * Dipakai di halaman publik (detail wisata) dan dashboard.
 */
export interface DestinasiDetail extends Destinasi {
  kategori: Kategori;
  admin: Pick<Profile, "id" | "nama" | "email">;
  fasilitas: Fasilitas[];
  fotos: Foto[];
  videos: Video[];
}

/**
 * Destinasi ringkas untuk tampilan kartu / list.
 * Hanya menyertakan kategori (perlu untuk label/filter), tanpa galeri.
 */
export interface DestinasiCard extends Destinasi {
  kategori: Kategori;
}

// ─── Dashboard Statistik ────────────────────────────────────────────────────

/** Data ringkasan untuk dashboard Super Admin. */
export interface StatistikSistem {
  totalDestinasi: number;
  totalAdminWisata: number;
  totalKategori: number;
  totalFasilitas: number;
  totalKunjungan: number;
  adminPending: number;
  destinasiTerpopuler?: DestinasiPopuler;
}

/** Destinasi beserta jumlah kunjungannya (untuk statistik popularitas). */
export interface DestinasiPopuler {
  destinasi: DestinasiCard;
  jumlahView: number;
}

/**
 * Item data master (kategori atau fasilitas) beserta jumlah destinasi yang
 * memakainya. Dipakai pada halaman Kelola Kategori & Kelola Fasilitas.
 */
export interface MasterItem {
  id: string;
  nama: string;
  ikon: string;
  jumlah: number;
}
