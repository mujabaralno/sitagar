/**
 * DATA TIRUAN (MOCK) — sumber tunggal data prototipe.
 *
 * ⚠️  Komponen TIDAK boleh mengimport file ini secara langsung.
 *     Komponen hanya memanggil fungsi di `lib/data.ts`.
 *     Saat migrasi ke Supabase, file ini cukup dihapus dan isi
 *     fungsi di `lib/data.ts` diganti dengan query database.
 */

import type {
  Destinasi,
  DestinasiFasilitas,
  DestinasiView,
  Fasilitas,
  Foto,
  Kategori,
  Profile,
  Video,
} from "@/src/types";

// ─── Profiles (akun tiap peran) ─────────────────────────────────────────────

export const profiles: Profile[] = [
  {
    id: "usr-superadmin",
    nama: "Dinas Pariwisata Garut",
    email: "disparbud@garutkab.go.id",
    role: "super_admin",
    statusPendaftaran: "approved",
    createdAt: "2026-01-05T08:00:00.000Z",
  },
  {
    id: "usr-admin-papandayan",
    nama: "Asep Sunandar",
    email: "asep.papandayan@gmail.com",
    role: "admin_wisata",
    statusPendaftaran: "approved",
    createdAt: "2026-02-10T09:30:00.000Z",
  },
  {
    id: "usr-admin-santolo",
    nama: "Rina Marlina",
    email: "rina.santolo@gmail.com",
    role: "admin_wisata",
    statusPendaftaran: "approved",
    createdAt: "2026-02-18T10:15:00.000Z",
  },
  {
    id: "usr-admin-cangkuang",
    nama: "Dadang Hermawan",
    email: "dadang.cangkuang@gmail.com",
    role: "admin_wisata",
    statusPendaftaran: "approved",
    createdAt: "2026-03-02T14:00:00.000Z",
  },
  {
    id: "usr-admin-pending",
    nama: "Yanti Nurhayati",
    email: "yanti.curugorok@gmail.com",
    role: "admin_wisata",
    statusPendaftaran: "pending",
    createdAt: "2026-06-10T11:45:00.000Z",
  },
  {
    id: "usr-admin-rejected",
    nama: "Budi Santoso",
    email: "budi.wisata@gmail.com",
    role: "admin_wisata",
    statusPendaftaran: "rejected",
    createdAt: "2026-05-22T16:20:00.000Z",
  },
  {
    id: "usr-pengunjung",
    nama: "Wisatawan Umum",
    email: "pengunjung@example.com",
    role: "pengunjung",
    statusPendaftaran: "approved",
    createdAt: "2026-04-01T07:00:00.000Z",
  },
];

// ─── Categories ─────────────────────────────────────────────────────────────

export const kategori: Kategori[] = [
  { id: "kat-alam", nama: "Alam", ikon: "mountain" },
  { id: "kat-budaya", nama: "Budaya", ikon: "landmark" },
  { id: "kat-kuliner", nama: "Kuliner", ikon: "utensils" },
  { id: "kat-bahari", nama: "Bahari", ikon: "waves" },
  { id: "kat-petualangan", nama: "Petualangan", ikon: "tent-tree" },
];

// ─── Facilities ─────────────────────────────────────────────────────────────

export const fasilitas: Fasilitas[] = [
  { id: "fas-toilet", nama: "Toilet", ikon: "toilet" },
  { id: "fas-parkir", nama: "Area Parkir", ikon: "square-parking" },
  { id: "fas-mushola", nama: "Mushola", ikon: "moon-star" },
  { id: "fas-warung", nama: "Warung Makan", ikon: "utensils" },
  { id: "fas-gazebo", nama: "Gazebo", ikon: "home" },
  { id: "fas-spotfoto", nama: "Spot Foto", ikon: "camera" },
  { id: "fas-penginapan", nama: "Penginapan", ikon: "bed-double" },
  { id: "fas-pemandu", nama: "Pemandu Wisata", ikon: "user-round" },
];

// ─── Destinations ───────────────────────────────────────────────────────────

export const destinasi: Destinasi[] = [
  {
    id: "dst-papandayan",
    nama: "Gunung Papandayan",
    deskripsi:
      "Gunung api strato setinggi 2.665 mdpl dengan kawah aktif, hutan mati ikonik, dan padang edelweiss Tegal Alun. Salah satu jalur pendakian paling ramah pemula di Jawa Barat.",
    thumbnailUrl: "https://picsum.photos/seed/papandayan/1200/800",
    hargaTiket: 35000,
    jamOperasional: "24 Jam",
    alamat: "Cisurupan, Kabupaten Garut, Jawa Barat",
    lat: -7.32,
    lng: 107.73,
    kategoriId: "kat-petualangan",
    adminId: "usr-admin-papandayan",
    createdAt: "2026-02-12T08:00:00.000Z",
  },
  {
    id: "dst-santolo",
    nama: "Pantai Santolo",
    deskripsi:
      "Pantai pasir putih di pesisir selatan Garut dengan dermaga, perahu nelayan, dan spot sunset favorit. Tersedia jembatan menuju pulau kecil di seberang.",
    thumbnailUrl: "https://picsum.photos/seed/santolo/1200/800",
    hargaTiket: 10000,
    jamOperasional: "06.00–18.00 WIB",
    alamat: "Cikelet, Kabupaten Garut, Jawa Barat",
    lat: -7.6519,
    lng: 107.6856,
    kategoriId: "kat-bahari",
    adminId: "usr-admin-santolo",
    createdAt: "2026-02-20T09:00:00.000Z",
  },
  {
    id: "dst-rancabuaya",
    nama: "Pantai Rancabuaya",
    deskripsi:
      "Pantai berkarang dengan tebing-tebing tinggi, air terjun yang langsung jatuh ke laut, dan ombak besar khas pantai selatan. Cocok untuk menikmati panorama dramatis.",
    thumbnailUrl: "https://picsum.photos/seed/rancabuaya/1200/800",
    hargaTiket: 10000,
    jamOperasional: "06.00–18.00 WIB",
    alamat: "Caringin, Kabupaten Garut, Jawa Barat",
    lat: -7.5167,
    lng: 107.4167,
    kategoriId: "kat-bahari",
    adminId: "usr-admin-santolo",
    createdAt: "2026-02-22T10:00:00.000Z",
  },
  {
    id: "dst-cangkuang",
    nama: "Candi Cangkuang",
    deskripsi:
      "Satu-satunya candi Hindu di Tanah Sunda, terletak di tengah danau dan dikelilingi Kampung Adat Pulo. Diakses dengan rakit bambu, berpadu situs budaya dan religi.",
    thumbnailUrl: "https://picsum.photos/seed/cangkuang/1200/800",
    hargaTiket: 15000,
    jamOperasional: "08.00–17.00 WIB",
    alamat: "Leles, Kabupaten Garut, Jawa Barat",
    lat: -7.0939,
    lng: 107.9183,
    kategoriId: "kat-budaya",
    adminId: "usr-admin-cangkuang",
    createdAt: "2026-03-05T08:30:00.000Z",
  },
  {
    id: "dst-bagendit",
    nama: "Situ Bagendit",
    deskripsi:
      "Danau alami yang telah direvitalisasi dengan wahana permainan air, rakit, sepeda air, dan jembatan kayu mengelilingi danau. Destinasi keluarga yang ikonik di Garut.",
    thumbnailUrl: "https://picsum.photos/seed/bagendit/1200/800",
    hargaTiket: 20000,
    jamOperasional: "07.00–17.00 WIB",
    alamat: "Banyuresmi, Kabupaten Garut, Jawa Barat",
    lat: -7.1556,
    lng: 107.9472,
    kategoriId: "kat-alam",
    adminId: "usr-admin-cangkuang",
    createdAt: "2026-03-08T09:00:00.000Z",
  },
  {
    id: "dst-curug-orok",
    nama: "Curug Orok",
    deskripsi:
      "Air terjun setinggi sekitar 45 meter dengan kolam alami di bawahnya, dikelilingi kebun teh dan udara sejuk pegunungan. Tersedia area kemah dan gazebo.",
    thumbnailUrl: "https://picsum.photos/seed/curugorok/1200/800",
    hargaTiket: 15000,
    jamOperasional: "08.00–17.00 WIB",
    alamat: "Cikajang, Kabupaten Garut, Jawa Barat",
    lat: -7.4083,
    lng: 107.7969,
    kategoriId: "kat-alam",
    adminId: "usr-admin-papandayan",
    createdAt: "2026-03-15T10:00:00.000Z",
  },
  {
    id: "dst-darajat",
    nama: "Darajat Pass",
    deskripsi:
      "Kawasan wisata pegunungan dengan kolam air panas alami, water boom, dan pemandangan perbukitan. Sangat populer untuk berendam di tengah udara dingin.",
    thumbnailUrl: "https://picsum.photos/seed/darajat/1200/800",
    hargaTiket: 50000,
    jamOperasional: "08.00–20.00 WIB",
    alamat: "Pasirwangi, Kabupaten Garut, Jawa Barat",
    lat: -7.2,
    lng: 107.7333,
    kategoriId: "kat-alam",
    adminId: "usr-admin-papandayan",
    createdAt: "2026-03-20T11:00:00.000Z",
  },
  {
    id: "dst-talaga-bodas",
    nama: "Kawah Talaga Bodas",
    deskripsi:
      "Kawah dengan danau belerang berwarna putih kehijauan di ketinggian 1.512 mdpl. Suasana tenang, berkabut, dengan sumber air panas di sekitarnya.",
    thumbnailUrl: "https://picsum.photos/seed/talagabodas/1200/800",
    hargaTiket: 20000,
    jamOperasional: "07.00–16.00 WIB",
    alamat: "Wanaraja, Kabupaten Garut, Jawa Barat",
    lat: -7.2086,
    lng: 108.0739,
    kategoriId: "kat-petualangan",
    adminId: "usr-admin-cangkuang",
    createdAt: "2026-04-02T08:00:00.000Z",
  },
  {
    id: "dst-kampung-sampireun",
    nama: "Kampung Sampireun",
    deskripsi:
      "Resor tradisional Sunda berupa bungalow di atas danau, lengkap dengan kuliner khas dan pertunjukan budaya. Perpaduan ketenangan alam dan kearifan lokal.",
    thumbnailUrl: "https://picsum.photos/seed/sampireun/1200/800",
    hargaTiket: 25000,
    jamOperasional: "08.00–21.00 WIB",
    alamat: "Samarang, Kabupaten Garut, Jawa Barat",
    lat: -7.1681,
    lng: 107.8333,
    kategoriId: "kat-budaya",
    adminId: "usr-admin-santolo",
    createdAt: "2026-04-10T09:30:00.000Z",
  },
  {
    id: "dst-sentra-dodol",
    nama: "Sentra Dodol Picnic",
    deskripsi:
      "Pusat oleh-oleh dan wisata edukasi pembuatan dodol Garut. Pengunjung dapat melihat proses produksi langsung dan mencicipi aneka varian dodol legendaris.",
    thumbnailUrl: "https://picsum.photos/seed/dodol/1200/800",
    hargaTiket: 0,
    jamOperasional: "08.00–17.00 WIB",
    alamat: "Tarogong Kidul, Kabupaten Garut, Jawa Barat",
    lat: -7.2167,
    lng: 107.8833,
    kategoriId: "kat-kuliner",
    adminId: "usr-admin-papandayan",
    createdAt: "2026-04-15T10:00:00.000Z",
  },
];

// ─── Photos (galeri per destinasi) ──────────────────────────────────────────

export const foto: Foto[] = [
  { id: "fto-papandayan-1", destinasiId: "dst-papandayan", url: "https://picsum.photos/seed/papandayan-a/1000/700", caption: "Hutan mati Papandayan" },
  { id: "fto-papandayan-2", destinasiId: "dst-papandayan", url: "https://picsum.photos/seed/papandayan-b/1000/700", caption: "Kawah belerang aktif" },
  { id: "fto-papandayan-3", destinasiId: "dst-papandayan", url: "https://picsum.photos/seed/papandayan-c/1000/700", caption: "Padang edelweiss Tegal Alun" },
  { id: "fto-santolo-1", destinasiId: "dst-santolo", url: "https://picsum.photos/seed/santolo-a/1000/700", caption: "Dermaga Pantai Santolo" },
  { id: "fto-santolo-2", destinasiId: "dst-santolo", url: "https://picsum.photos/seed/santolo-b/1000/700", caption: "Sunset di tepi pantai" },
  { id: "fto-rancabuaya-1", destinasiId: "dst-rancabuaya", url: "https://picsum.photos/seed/rancabuaya-a/1000/700", caption: "Tebing karang Rancabuaya" },
  { id: "fto-cangkuang-1", destinasiId: "dst-cangkuang", url: "https://picsum.photos/seed/cangkuang-a/1000/700", caption: "Candi di tengah danau" },
  { id: "fto-cangkuang-2", destinasiId: "dst-cangkuang", url: "https://picsum.photos/seed/cangkuang-b/1000/700", caption: "Rakit bambu menuju candi" },
  { id: "fto-bagendit-1", destinasiId: "dst-bagendit", url: "https://picsum.photos/seed/bagendit-a/1000/700", caption: "Jembatan kayu Situ Bagendit" },
  { id: "fto-curug-orok-1", destinasiId: "dst-curug-orok", url: "https://picsum.photos/seed/curugorok-a/1000/700", caption: "Air terjun Curug Orok" },
  { id: "fto-darajat-1", destinasiId: "dst-darajat", url: "https://picsum.photos/seed/darajat-a/1000/700", caption: "Kolam air panas Darajat" },
  { id: "fto-talaga-bodas-1", destinasiId: "dst-talaga-bodas", url: "https://picsum.photos/seed/talagabodas-a/1000/700", caption: "Danau belerang Talaga Bodas" },
  { id: "fto-sampireun-1", destinasiId: "dst-kampung-sampireun", url: "https://picsum.photos/seed/sampireun-a/1000/700", caption: "Bungalow di atas danau" },
  { id: "fto-dodol-1", destinasiId: "dst-sentra-dodol", url: "https://picsum.photos/seed/dodol-a/1000/700", caption: "Proses pembuatan dodol" },
];

// ─── Videos (per destinasi) ─────────────────────────────────────────────────

export const video: Video[] = [
  { id: "vid-papandayan-1", destinasiId: "dst-papandayan", url: "https://www.youtube.com/embed/aqz-KE-bpKQ", judul: "Pendakian Gunung Papandayan" },
  { id: "vid-santolo-1", destinasiId: "dst-santolo", url: "https://www.youtube.com/embed/aqz-KE-bpKQ", judul: "Pesona Pantai Santolo" },
  { id: "vid-cangkuang-1", destinasiId: "dst-cangkuang", url: "https://www.youtube.com/embed/aqz-KE-bpKQ", judul: "Menjelajah Candi Cangkuang" },
  { id: "vid-bagendit-1", destinasiId: "dst-bagendit", url: "https://www.youtube.com/embed/aqz-KE-bpKQ", judul: "Wisata Keluarga Situ Bagendit" },
];

// ─── Pivot destinasi ↔ fasilitas ────────────────────────────────────────────

export const destinasiFasilitas: DestinasiFasilitas[] = [
  { destinasiId: "dst-papandayan", fasilitasId: "fas-toilet" },
  { destinasiId: "dst-papandayan", fasilitasId: "fas-parkir" },
  { destinasiId: "dst-papandayan", fasilitasId: "fas-mushola" },
  { destinasiId: "dst-papandayan", fasilitasId: "fas-warung" },
  { destinasiId: "dst-papandayan", fasilitasId: "fas-pemandu" },
  { destinasiId: "dst-santolo", fasilitasId: "fas-toilet" },
  { destinasiId: "dst-santolo", fasilitasId: "fas-parkir" },
  { destinasiId: "dst-santolo", fasilitasId: "fas-warung" },
  { destinasiId: "dst-santolo", fasilitasId: "fas-penginapan" },
  { destinasiId: "dst-santolo", fasilitasId: "fas-spotfoto" },
  { destinasiId: "dst-rancabuaya", fasilitasId: "fas-toilet" },
  { destinasiId: "dst-rancabuaya", fasilitasId: "fas-parkir" },
  { destinasiId: "dst-rancabuaya", fasilitasId: "fas-warung" },
  { destinasiId: "dst-cangkuang", fasilitasId: "fas-toilet" },
  { destinasiId: "dst-cangkuang", fasilitasId: "fas-parkir" },
  { destinasiId: "dst-cangkuang", fasilitasId: "fas-mushola" },
  { destinasiId: "dst-cangkuang", fasilitasId: "fas-spotfoto" },
  { destinasiId: "dst-bagendit", fasilitasId: "fas-toilet" },
  { destinasiId: "dst-bagendit", fasilitasId: "fas-parkir" },
  { destinasiId: "dst-bagendit", fasilitasId: "fas-mushola" },
  { destinasiId: "dst-bagendit", fasilitasId: "fas-warung" },
  { destinasiId: "dst-bagendit", fasilitasId: "fas-gazebo" },
  { destinasiId: "dst-curug-orok", fasilitasId: "fas-toilet" },
  { destinasiId: "dst-curug-orok", fasilitasId: "fas-parkir" },
  { destinasiId: "dst-curug-orok", fasilitasId: "fas-gazebo" },
  { destinasiId: "dst-curug-orok", fasilitasId: "fas-warung" },
  { destinasiId: "dst-darajat", fasilitasId: "fas-toilet" },
  { destinasiId: "dst-darajat", fasilitasId: "fas-parkir" },
  { destinasiId: "dst-darajat", fasilitasId: "fas-mushola" },
  { destinasiId: "dst-darajat", fasilitasId: "fas-warung" },
  { destinasiId: "dst-darajat", fasilitasId: "fas-penginapan" },
  { destinasiId: "dst-talaga-bodas", fasilitasId: "fas-toilet" },
  { destinasiId: "dst-talaga-bodas", fasilitasId: "fas-parkir" },
  { destinasiId: "dst-talaga-bodas", fasilitasId: "fas-pemandu" },
  { destinasiId: "dst-kampung-sampireun", fasilitasId: "fas-toilet" },
  { destinasiId: "dst-kampung-sampireun", fasilitasId: "fas-parkir" },
  { destinasiId: "dst-kampung-sampireun", fasilitasId: "fas-mushola" },
  { destinasiId: "dst-kampung-sampireun", fasilitasId: "fas-warung" },
  { destinasiId: "dst-kampung-sampireun", fasilitasId: "fas-penginapan" },
  { destinasiId: "dst-sentra-dodol", fasilitasId: "fas-toilet" },
  { destinasiId: "dst-sentra-dodol", fasilitasId: "fas-parkir" },
  { destinasiId: "dst-sentra-dodol", fasilitasId: "fas-mushola" },
];

// ─── Log kunjungan (untuk statistik) ────────────────────────────────────────
// Jumlah entri per destinasi mensimulasikan popularitas.

export const destinasiView: DestinasiView[] = [
  ...Array.from({ length: 1240 }, (_, i): DestinasiView => ({ id: `vw-papandayan-${i}`, destinasiId: "dst-papandayan", viewedAt: "2026-06-01T00:00:00.000Z" })),
  ...Array.from({ length: 980 }, (_, i): DestinasiView => ({ id: `vw-santolo-${i}`, destinasiId: "dst-santolo", viewedAt: "2026-06-01T00:00:00.000Z" })),
  ...Array.from({ length: 760 }, (_, i): DestinasiView => ({ id: `vw-bagendit-${i}`, destinasiId: "dst-bagendit", viewedAt: "2026-06-01T00:00:00.000Z" })),
  ...Array.from({ length: 540 }, (_, i): DestinasiView => ({ id: `vw-cangkuang-${i}`, destinasiId: "dst-cangkuang", viewedAt: "2026-06-01T00:00:00.000Z" })),
  ...Array.from({ length: 430 }, (_, i): DestinasiView => ({ id: `vw-darajat-${i}`, destinasiId: "dst-darajat", viewedAt: "2026-06-01T00:00:00.000Z" })),
  ...Array.from({ length: 320 }, (_, i): DestinasiView => ({ id: `vw-rancabuaya-${i}`, destinasiId: "dst-rancabuaya", viewedAt: "2026-06-01T00:00:00.000Z" })),
];
