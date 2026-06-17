# SITAGAR

**Sistem Informasi Pariwisata Kabupaten Garut** — website yang menyatukan informasi
destinasi wisata Garut (alam, budaya, kuliner, bahari): daftar, detail, lokasi, fasilitas,
harga tiket, jam operasional, galeri foto, dan video.

> Skripsi Prodi Rekayasa Perangkat Lunak — Universitas Garut.
> **Status: PRODUKSI** — telah terintegrasi penuh dengan Supabase (Database, Auth, Storage).

---

## Teknologi

| Lapisan | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) + React 19 |
| Bahasa | TypeScript (strict, tanpa `any`) |
| Styling & UI | Tailwind CSS v4 + shadcn/ui (Radix) |
| Ikon | lucide-react |
| Grafik | Recharts (lewat shadcn `chart`) |
| Notifikasi | sonner |
| Tema terang/gelap | next-themes |

Terintegrasi penuh dengan **Supabase** (PostgreSQL + Auth + RLS) untuk pangkalan data dan autentikasi, serta menggunakan **Cloudinary** untuk penyimpanan media. Peta interaktif menggunakan **Leaflet** (React-Leaflet). Deploy via **Vercel**.

## Persiapan & Instalasi

1. **Klon repositori dan instal dependensi:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Konfigurasi Environment (`.env.local`):**
   Buat file `.env.local` di *root* proyek Anda berdasarkan format ini. Anda memerlukan kredensial dari *Project Settings* [Supabase](https://supabase.com) dan [Cloudinary](https://cloudinary.com):
   
   ```env
   # Supabase Credentials
   NEXT_PUBLIC_SUPABASE_URL=https://[PROJECT-ID].supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=ey...

   # Cloudinary Credentials (Upload API)
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=name
   NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=preset_name
   ```

3. **Inisialisasi Database (Supabase):**
   Pastikan Anda telah mengeksekusi skema database beserta RLS (Row Level Security) melalui *SQL Editor* di Supabase Dashboard. Anda bisa menyalinnya dari [schema.sql](./schema.sql).

4. **Menjalankan Peladen Pengembang:**
   ```bash
   npm run dev          # Aplikasi berjalan di http://localhost:3000
   ```

Skrip lain:
```bash
npm run build        # build produksi
npm run start        # jalankan hasil build
npm run lint         # ESLint
```

## Peran dan Hak Akses

Sistem menggunakan **Supabase Auth** untuk mengelola sesi. Profil pengguna dan peran (Role) ditentukan saat pendaftaran dan verifikasi akun:

| Peran | Area | Hak akses |
| --- | --- | --- |
| **Pengunjung** | `/`, `/wisata`, `/wisata/[id]` | Lihat daftar wisata, detail, galeri, pencarian, dan peta — *(tidak perlu login)*. |
| **Admin Wisata** | `/admin/*` | Kelola *(CRUD)* profil dan destinasi miliknya secara eksklusif. |
| **Super Admin** | `/superadmin/*` | Punya akses dewa. Mengelola semua data master kategori, fasilitas, menyetujui akun Admin Wisata (Approval), hak akses pengguna, serta memantau analitik statistik sistem keseluruhan. |

## Halaman utama

- **Publik** — Beranda (hero, kategori, wisata unggulan), Daftar Wisata (pencarian + filter
  kategori), Detail Wisata (deskripsi, fasilitas, galeri lightbox, video, peta).
- **Admin Wisata** — Dashboard, Wisata Saya (tabel + CRUD).
- **Super Admin** — Dashboard (ringkasan + menu), Kelola Wisata, Kelola Kategori, Kelola
  Fasilitas, Persetujuan Admin, Hak Akses Pengguna, Statistik (kartu + grafik).

> Aplikasi sudah dijamin keamanannya lewat aturan *Supabase Row Level Security* (RLS) dan validasi formulir berlapis (*Zod*).

## Struktur proyek

```
app/
  (public)/      Halaman publik (navbar + footer)
  (auth)/        Masuk & Daftar (layout minimal)
  (dashboard)/   Dashboard Admin Wisata & Super Admin (sidebar)
components/      Komponen aplikasi + components/ui (shadcn)
  data.ts        Pintu operasi data backend (Supabase server-side queries)
  format.ts      Format Rupiah, tanggal, inisial, embed video URL
  format.ts      Format Rupiah, tanggal, inisial
  icon-map.ts    Registry ikon
src/types/       Tipe domain (Destinasi, Kategori, Profile, dll)
hooks/           use-role, use-mobile
docs/            PRD-SITAGAR.pdf
```

## Konvensi

- Semua UI memakai komponen **shadcn/ui**.
- **Tanpa `any`**; tipe domain di `src/types/index.ts`.
- Warna **hanya token semantik** dari `app/globals.css` — tanpa warna hardcoded, tanpa
  gradasi.
- Komponen mengambil data **hanya** lewat `lib/data.ts`.

## Arsitektur Data

Seluruh interaksi *client* disajikan via komponen responsif **shadcn/ui**, sementara aksi mutasi data (*create/update/delete*) dijalankan eksklusif lewat *Server Actions* (`app/actions/*`). Pengambilan data statis ditarik langsung dari peladen (`lib/data.ts`) agar optimal dalam hal SEO dan memangkas waktu muat (*Server-Side Rendering*).

## Verifikasi

```bash
npx tsc --noEmit     # type-check (harus bersih)
npx next build       # build (harus sukses)
```
