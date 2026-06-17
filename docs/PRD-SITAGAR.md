#### PRODUCT REQUIREMENTS DOCUMENT

# SITAGAR

#### Sistem Informasi Pariwisata Kabupaten Garut — Berbasis Website

```
Produk
Website SITAGAR
```
```
Metode
Agile (Scrumban)
```
```
Versi
2.
```
```
Tanggal
15 Juni 2026
```
## 1. Overview

### Untuk Siapa

- Super Admin (Dinas Pariwisata Kabupaten Garut) — pemegang kendali penuh atas sistem dan data

##### wisata.

- Admin Wisata — pengelola/operator destinasi yang mendaftar dan disetujui Super Admin, mengelola

##### data wisatanya sendiri.

- Pengunjung — wisatawan umum yang mengakses informasi wisata secara publik tanpa perlu login.

### Masalah

##### Potensi wisata Kabupaten Garut (alam, budaya, kuliner) sangat beragam, namun informasi destinasi,

##### fasilitas, harga tiket, jam operasional, foto, dan video tersebar dan belum terkelola terpusat. Pengunjung

##### sulit memperoleh informasi yang akurat dan terkini, sementara pengelola destinasi tidak punya sarana

##### terstruktur untuk memperbarui datanya, dan Dinas Pariwisata membutuhkan kendali serta gambaran

##### menyeluruh atas seluruh data wisata.

### Value Proposition

##### SITAGAR menyatukan seluruh informasi pariwisata Garut dalam satu website yang cepat, ramah SEO,

##### dan kaya media (foto & video). Sistem menerapkan tiga tingkat peran: Dinas Pariwisata sebagai Super

##### Admin mengendalikan data master & menyetujui admin, Admin Wisata mengelola destinasinya secara

##### mandiri, dan Pengunjung menikmati informasi lengkap. Hasilnya: pengelolaan terstruktur, transparan, dan

##### mutakhir.

## 2. Peran Pengguna & Hak Akses

```
Peran Dipegang Oleh Hak Akses
```
```
SUPER
ADMIN
```
```
Dinas Pariwisata
Kabupaten Garut
```
```
Mengelola seluruh wisata; mengelola kategori wisata; mengelola
fasilitas wisata; menyetujui pendaftaran Admin Wisata; menetapkan
hak akses pengguna; melihat statistik sistem.
```
```
ADMIN
WISATA
```
```
Pengelola / operator
destinasi (disetujui
Super Admin)
```
```
Mengelola data wisata miliknya; mengunggah thumbnail wisata;
mengelola video wisata; memperbarui informasi wisata.
```
```
PENGUNJ
UNG
```
```
Wisatawan umum
(publik, tanpa login)
```
```
Melihat seluruh informasi wisata: daftar, detail, lokasi, fasilitas,
harga tiket, jam operasional, galeri foto, dan video wisata.
```
```
Alur pendaftaran: Admin Wisata mendaftar → berstatus menunggu (pending) → Super Admin menyetujui/menolak → setelah
disetujui, Admin Wisata dapat mengelola destinasinya.
```

## 3. Tech Stack

```
Lapisan Teknologi Alasan Pemilihan
```
```
Framework / Frontend Next.js (React) + TypeScript
SSR/SSG untuk SEO destinasi, routing rapi,
type-safe.
```
```
Styling & Komponen
UI
Tailwind CSS + shadcn/ui
shadcn/ui (komponen berbasis Radix + Tailwind)
untuk UI konsisten, aksesibel, dan cepat dibangun.
```
```
Backend & Database Supabase (PostgreSQL)
DB relasional + Auth + Row Level Security (RLS)
untuk tiga tingkat peran.
```
```
Autentikasi Supabase Auth
Login/registrasi + peran (super admin, admin
wisata, pengunjung) & alur persetujuan.
```
```
Media (foto & video) Cloudinary
Optimasi & transformasi otomatis thumbnail, galeri
foto, dan video wisata.
```
```
Peta Leaflet / Google Maps API Peta interaktif lokasi destinasi.
```
```
Hosting / Deploy Vercel + Supabase Cloud
Deploy otomatis terintegrasi Next.js; backend
managed.
```
```
Version Control Git + GitHub Manajemen kode & CI/CD ke Vercel.
```
## 4. Features (per Peran)

Hampir seluruh fitur di bawah berstatus MVP karena merupakan kebutuhan inti tiap peran. Fitur pendukung tambahan
ditandai LATER.

### Super Admin (Dinas Pariwisata)

```
Fitur Deskripsi Prioritas
```
```
Kelola seluruh wisata
Lihat, ubah, hapus, dan moderasi semua destinasi dari seluruh Admin
Wisata.
```
```
MVP
```
```
Kelola kategori wisata CRUD kategori (alam, budaya, kuliner, dll). MVP
```
```
Kelola fasilitas wisata CRUD daftar fasilitas (toilet, parkir, mushola, dll). MVP
```
```
Setujui pendaftaran Admin
Wisata
Tinjau & setujui/tolak pendaftaran Admin Wisata. MVP
```
```
Tetapkan hak akses
pengguna
Atur peran/akses tiap pengguna. MVP
```
```
Statistik sistem Dashboard ringkasan: jumlah wisata, admin, kategori, kunjungan, dll. MVP
```
### Admin Wisata

```
Fitur Deskripsi Prioritas
```
```
Kelola data wisata
CRUD destinasi milik sendiri (nama, deskripsi, lokasi, harga, jam
operasional).
```
```
MVP
```
```
Unggah thumbnail wisata Unggah gambar sampul destinasi (Cloudinary). MVP
```

```
Kelola video wisata Tambah/ubah/hapus video destinasi (Cloudinary/embed). MVP
```
```
Perbarui informasi wisata Mutakhirkan detail destinasi kapan saja. MVP
```
```
Kelola galeri foto Unggah beberapa foto pendukung destinasi. MVP
```
### Pengunjung

```
Fitur Deskripsi Prioritas
```
```
Daftar wisata Telusuri seluruh destinasi dengan pencarian & filter kategori. MVP
```
```
Detail wisata Lihat deskripsi, lokasi, fasilitas, harga tiket, jam operasional. MVP
```
```
Galeri foto & video Lihat galeri foto dan video destinasi. MVP
```
```
Peta lokasi Lihat lokasi destinasi pada peta interaktif. MVP
```
```
Multi-bahasa (ID/EN) Antarmuka dwibahasa untuk wisatawan mancanegara. LATER
```

## 5. Data Model

### Tabel Utama

```
Tabel Kolom Kunci Keterangan
```
```
profiles
```
```
id (PK, ref auth.users), nama, role (super_admin /
admin_wisata / pengunjung), status_pendaftaran
(pending/approved/rejected)
```
```
Pengguna, peran, & status
persetujuan Admin Wisata.
```
```
categories id (PK), nama, ikon
Kategori wisata (dikelola Super
Admin).
```
```
facilities id (PK), nama, ikon
Fasilitas wisata (dikelola Super
Admin).
```
```
destinations
```
```
id (PK), nama, deskripsi, thumbnail_url,
harga_tiket, jam_operasional, alamat, lat, lng,
category_id (FK), admin_id (FK profiles)
```
```
Destinasi wisata; admin_id = Admin
Wisata pemilik.
```
```
photos id (PK), destination_id (FK), url, caption Galeri foto destinasi (Cloudinary).
```
```
videos id (PK), destination_id (FK), url, judul
Video wisata per destinasi
(Cloudinary/embed).
```
```
destination_facilities destination_id (FK), facility_id (FK)
Tabel pivot relasi destinasi ↔
fasilitas.
```
```
destination_views id (PK), destination_id (FK), viewed_at
Catatan kunjungan untuk statistik
sistem (opsional).
```
### Relasi & Aturan Akses (RLS)

- categories 1 — ∞ destinations; destinations ∞ — ∞ facilities (via destination_facilities).
- profiles (admin_wisata) 1 — ∞ destinations (admin mengelola banyak destinasi miliknya).
- destinations 1 — ∞ photos dan 1 — ∞ videos.
- RLS — Pengunjung/publik: hanya boleh membaca destinasi beserta foto/video/fasilitasnya.
- RLS — Admin Wisata: boleh menulis hanya baris destinations/photos/videos dengan admin_id

##### miliknya, dan hanya bila status_pendaftaran = approved.

- RLS — Super Admin: akses penuh ke semua tabel + mengubah role & status_pendaftaran pada

##### profiles.


## 6. Phases (Urutan Pengerjaan)

##### Mengikuti Agile/Scrumban dan dikerjakan per fitur (backend dulu, lalu frontend) tiap fase.

```
Fase Nama Aktivitas
```
```
Fase 0 Setup & Fondasi
Repo Git, Next.js + TypeScript + Tailwind + shadcn/ui, koneksi
Supabase, skema awal & RLS, generate types, deploy awal Vercel.
```
```
Fase 1 Autentikasi & Peran
Auth Supabase, tiga peran, alur pendaftaran & persetujuan Admin
Wisata, penetapan hak akses oleh Super Admin.
```
```
Fase 2 Data Master (Super Admin) CRUD kategori & fasilitas wisata.
```
```
Fase 3
Manajemen Wisata (Admin
Wisata)
```
```
CRUD destinasi miliknya, thumbnail, galeri foto, video, perbarui
informasi.
```
```
Fase 4 Halaman Publik (Pengunjung)
Daftar, pencarian/filter, detail (lokasi, fasilitas, harga, jam), galeri
foto & video, peta.
```
```
Fase 5 Statistik Sistem Dashboard ringkasan & statistik untuk Super Admin.
```
```
Fase 6 Pengujian, SEO & Rilis
Black box testing, optimasi SEO & media, perbaikan bug,
deployment final.
```
PRD v2.0 — menambahkan tiga tingkat peran (Super Admin/Dinas, Admin Wisata, Pengunjung), video wisata, alur
persetujuan admin, statistik sistem, dan komponen UI shadcn/ui. — Universitas Garut, Prodi Rekayasa Perangkat Lunak.


