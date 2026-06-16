<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# SITAGAR — Panduan untuk Agent

SITAGAR (Sistem Informasi Pariwisata Kabupaten Garut) adalah skripsi Prodi Rekayasa
Perangkat Lunak, Universitas Garut. **Tahap saat ini: PROTOTIPE** — seluruh data berasal
dari mock (tanpa database). Komunikasi proyek dalam Bahasa Indonesia.

## Aturan wajib (jangan dilanggar)

1. **Komponen UI hanya dari shadcn/ui.** Jangan pakai library UI lain atau elemen mentah
   bila komponen shadcn tersedia. Tambah komponen baru via `npx shadcn@latest add <nama>`.
2. **TypeScript strict, dilarang `any`.** Pakai tipe spesifik, generik, atau `unknown` +
   type guard. Semua tipe domain didefinisikan di `src/types/index.ts`.
3. **Warna hanya token semantik.** Gunakan `bg-background`, `bg-muted`, `bg-primary`,
   `bg-sidebar`, `text-foreground`, `text-muted-foreground`, `border`, dst. **Dilarang**
   warna arbitrary (`bg-[#...]`, `text-[...]`) atau utilitas warna mentah (`bg-blue-500`).
   **Dilarang gradasi.** Semua warna diatur di `app/globals.css` agar bisa diganti dari
   satu tempat. Grafik memakai token `--chart-1..5`.
4. **Komponen TIDAK mengambil data sendiri.** Komponen hanya memanggil fungsi async di
   `lib/data.ts`. Data mentah di `lib/mock/data.ts` **tidak boleh** diimport langsung.
5. **Next.js 16:** `params` dan `searchParams` adalah `Promise` — selalu `await` dulu.
6. Sebelum menulis kode Next.js, baca dokumen relevan di `node_modules/next/dist/docs/`.

## Peta arsitektur

```
app/
  (public)/      Navbar + footer — Pengunjung: / , /wisata , /wisata/[id]
  (auth)/        Layout minimal — /masuk , /daftar
  (dashboard)/   Sidebar shell — Admin Wisata (/admin/*) & Super Admin (/superadmin/*)
src/types/index.ts   Sumber tunggal tipe domain
lib/
  data.ts        ⭐ SATU-SATUNYA pintu data — semua fungsi async (titik ganti ke Supabase)
  mock/data.ts   Array data tiruan (hanya dipakai lib/data.ts)
  navigation.ts  ROLE_CONFIG (menu per peran), roleFromPathname, DEMO_ADMIN_ID
  format.ts      formatRupiah, inisial, formatTanggal
  icon-map.ts    getIcon + ICON_OPTIONS (registry tunggal)
hooks/use-role.ts   Peran prototipe diturunkan dari URL (bukan auth)
```

### Prinsip kunci prototipe

- **Peran diturunkan dari URL** (`roleFromPathname`): `/superadmin*` → super_admin,
  `/admin*` → admin_wisata, selain itu pengunjung. Role switcher hanya navigasi. Tidak ada
  auth nyata. Admin aktif disimulasikan oleh `DEMO_ADMIN_ID`.
- **CRUD hanya state lokal** (`useState`) di komponen manager — belum disimpan ke mana pun.
- **Tipe camelCase, kolom DB snake_case.** `lib/data.ts` adalah batas pemetaan: saat
  migrasi, di sinilah `thumbnail_url` → `thumbnailUrl`, dll. dipetakan.

---

## Mengganti data dummy → data asli (Supabase)

Arsitektur sengaja dirancang agar migrasi **tidak menyentuh komponen/halaman**. Semua
fungsi di `lib/data.ts` sudah `async`, jadi cukup ganti isinya. Ikuti urutan ini.

### 0. Persiapan
```bash
npm install @supabase/supabase-js @supabase/ssr
```
`.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

### 1. Skema database
Buat tabel sesuai `src/types/index.ts` (PRD Bagian 5): `profiles`, `categories`,
`facilities`, `destinations`, `photos`, `videos`, `destination_facilities`,
`destination_views`. Kolom DB **snake_case**.

### 2. Klien Supabase
Buat `lib/supabase/server.ts` dan `lib/supabase/client.ts` mengikuti pola `@supabase/ssr`
(cek dokumen Supabase versi terpasang).

### 3. Ganti isi `lib/data.ts` (signature tetap sama)
Komponen tidak berubah karena bentuk kembalian dipertahankan. Contoh:

```ts
// SEBELUM (mock)
export async function getDestinasi(): Promise<DestinasiCard[]> {
  return clone(destinasi.map(toCard));
}

// SESUDAH (Supabase) — petakan snake_case → camelCase + join kategori
export async function getDestinasi(): Promise<DestinasiCard[]> {
  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("*, kategori:categories(*)");
  if (error) throw error;
  return (data ?? []).map((d) => ({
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
    kategori: d.kategori,
  }));
}
```
Untuk `getDestinasiById` (mengembalikan `DestinasiDetail`), join juga
`photos`, `videos`, `facilities` (via `destination_facilities`), dan `profiles` (admin).
Setelah semua fungsi pindah, **hapus `lib/mock/data.ts`** dan helper `clone`.

### 4. Autentikasi & peran (ganti mekanisme prototipe)
- Ganti `hooks/use-role.ts`: ambil peran dari sesi Supabase / baris `profiles`, bukan dari
  URL. Pertimbangkan proteksi route via `proxy.ts`/layout (cek dok Next.js terpasang).
- Ganti `DEMO_ADMIN_ID` (di `lib/navigation.ts`) dengan `user.id` pengguna terautentikasi.
- Role switcher boleh dijadikan alat khusus dev, atau dihapus.
- Implementasikan alur daftar→pending→approved (`/daftar`, `/masuk`).

### 5. Mutasi (ganti state lokal → tulis ke DB)
Ubah komponen manager dari `useState` menjadi **Server Actions** yang menulis ke Supabase
lalu `revalidatePath(...)`:
- `components/admin-wisata-manager.tsx` (CRUD destinasi)
- `components/master-data-manager.tsx` (CRUD kategori & fasilitas)
- `components/persetujuan-manager.tsx` (ubah `status_pendaftaran`)
- `components/pengguna-manager.tsx` (ubah `role`)

### 6. Media (Cloudinary)
Ganti URL picsum/contoh: unggah thumbnail/galeri/video ke Cloudinary, simpan URL hasil di
`destinations.thumbnail_url`, `photos.url`, `videos.url`. Tambahkan domain Cloudinary ke
`images.remotePatterns` di `next.config.ts` (saat ini hanya `picsum.photos`).

### 7. RLS (PRD Bagian 5)
- Pengunjung/publik: hanya `SELECT` destinasi + foto/video/fasilitas.
- Admin Wisata: tulis hanya baris `admin_id` miliknya, dan hanya bila `status = approved`.
- Super Admin: akses penuh + ubah `role` & `status_pendaftaran`.

### Checklist migrasi
- [ ] Env + klien Supabase
- [ ] Skema + RLS
- [ ] Isi `lib/data.ts` diganti (semua fungsi)
- [ ] `lib/mock/data.ts` dihapus
- [ ] Auth + peran nyata (ganti use-role & DEMO_ADMIN_ID)
- [ ] Mutasi via Server Actions
- [ ] Media via Cloudinary + `next.config.ts`
- [ ] Uji tiap peran (black box)

## Verifikasi sebelum selesai
```bash
npx tsc --noEmit   # wajib bersih, tanpa any
npx next build     # wajib sukses
```
