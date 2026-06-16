# SITAGAR

**Sistem Informasi Pariwisata Kabupaten Garut** — website yang menyatukan informasi
destinasi wisata Garut (alam, budaya, kuliner, bahari): daftar, detail, lokasi, fasilitas,
harga tiket, jam operasional, galeri foto, dan video.

> Skripsi Prodi Rekayasa Perangkat Lunak — Universitas Garut.
> **Status: PROTOTIPE** — seluruh data masih tiruan (mock), belum terhubung database.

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

Rencana produksi (lihat [AGENTS.md](AGENTS.md)): **Supabase** (PostgreSQL + Auth + RLS),
**Cloudinary** (media), **Leaflet/Google Maps** (peta), deploy **Vercel**.

## Menjalankan

```bash
npm install
npm run dev          # http://localhost:3000
```

Skrip lain:

```bash
npm run build        # build produksi
npm run start        # jalankan hasil build
npm run lint         # ESLint
```

## Tiga peran (tanpa login di prototipe)

Karena belum ada autentikasi, gunakan **role switcher** di pojok header untuk berpindah
tampilan. Peran ditentukan dari URL:

| Peran | Area | Hak akses |
| --- | --- | --- |
| **Pengunjung** | `/`, `/wisata`, `/wisata/[id]` | Lihat daftar, detail, galeri, peta — tanpa login |
| **Admin Wisata** | `/admin/*` | Kelola destinasi miliknya |
| **Super Admin** | `/superadmin/*` | Kelola semua data, kategori, fasilitas, persetujuan admin, peran pengguna, statistik |

## Halaman utama

- **Publik** — Beranda (hero, kategori, wisata unggulan), Daftar Wisata (pencarian + filter
  kategori), Detail Wisata (deskripsi, fasilitas, galeri lightbox, video, peta).
- **Admin Wisata** — Dashboard, Wisata Saya (tabel + CRUD).
- **Super Admin** — Dashboard (ringkasan + menu), Kelola Wisata, Kelola Kategori, Kelola
  Fasilitas, Persetujuan Admin, Hak Akses Pengguna, Statistik (kartu + grafik).

> Semua aksi CRUD pada prototipe hanya mengubah **state lokal** — belum disimpan permanen.

## Struktur proyek

```
app/
  (public)/      Halaman publik (navbar + footer)
  (auth)/        Masuk & Daftar (layout minimal)
  (dashboard)/   Dashboard Admin Wisata & Super Admin (sidebar)
components/      Komponen aplikasi + components/ui (shadcn)
lib/
  data.ts        Pintu data tunggal (fungsi async) — titik ganti ke database
  mock/data.ts   Data tiruan
  navigation.ts  Konfigurasi peran & menu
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

## Dari prototipe ke data asli

Data layer (`lib/data.ts`) dirancang sebagai satu titik ganti: semua fungsi sudah `async`,
sehingga migrasi ke Supabase tidak mengubah komponen. Langkah lengkap, contoh kode, dan
checklist ada di **[AGENTS.md](AGENTS.md) → "Mengganti data dummy → data asli (Supabase)"**.

## Verifikasi

```bash
npx tsc --noEmit     # type-check (harus bersih)
npx next build       # build (harus sukses)
```
