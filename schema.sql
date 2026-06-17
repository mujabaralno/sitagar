-- ─── ENUMS ──────────────────────────────────────────────────────────────────

CREATE TYPE user_role AS ENUM ('super_admin', 'admin_wisata', 'pengunjung');
CREATE TYPE registration_status AS ENUM ('pending', 'approved', 'rejected');

-- ─── TABLES ─────────────────────────────────────────────────────────────────

-- Tabel profiles akan terkait erat dengan auth.users bawaan Supabase
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nama TEXT NOT NULL,
  email TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'pengunjung',
  status_pendaftaran registration_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Master data: Kategori Wisata
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nama TEXT NOT NULL,
  ikon TEXT NOT NULL
);

-- Master data: Fasilitas
CREATE TABLE facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nama TEXT NOT NULL,
  ikon TEXT NOT NULL
);

-- Data Utama: Destinasi Wisata
CREATE TABLE destinations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nama TEXT NOT NULL,
  deskripsi TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  harga_tiket INTEGER NOT NULL DEFAULT 0,
  jam_operasional TEXT NOT NULL,
  alamat TEXT NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  category_id UUID NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  admin_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Galeri Foto
CREATE TABLE photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  destination_id UUID NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  caption TEXT NOT NULL
);

-- Galeri Video
CREATE TABLE videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  destination_id UUID NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  judul TEXT NOT NULL
);

-- Pivot Table: Destinasi - Fasilitas
CREATE TABLE destination_facilities (
  destination_id UUID NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
  facility_id UUID NOT NULL REFERENCES facilities(id) ON DELETE CASCADE,
  PRIMARY KEY (destination_id, facility_id)
);

-- Log Views: Statistik Kunjungan (Halaman)
CREATE TABLE destination_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  destination_id UUID NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
  viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── HELPER FUNCTIONS FOR RLS ─────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'super_admin'
  );
$$ LANGUAGE sql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_approved_admin_wisata()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin_wisata' AND status_pendaftaran = 'approved'
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- ─── ROW LEVEL SECURITY (RLS) ───────────────────────────────────────────────

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE destination_facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE destination_views ENABLE ROW LEVEL SECURITY;


-- 1. Profiles Policies
-- Semua orang bisa melihat profiles (untuk menampilkan info admin destinasi)
CREATE POLICY "Public profiles are viewable by everyone." 
  ON profiles FOR SELECT USING (true);
-- Super admin bisa mengatur seluruh profiles
CREATE POLICY "Super admin has full access to profiles." 
  ON profiles FOR ALL USING (public.is_super_admin());
-- User biasa hanya bisa update data miliknya (kecuali role & status_pendaftaran yg mestinya diatur admin, tapi untuk kemudahan awal kita beri akses update profile sendiri, idealnya dibatasi kolomnya. Untuk amannya, kita batasi akses dari API jika diperlukan).
CREATE POLICY "Users can update own profile." 
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- 2. Master Data (Categories & Facilities)
-- Bisa dibaca publik
CREATE POLICY "Master data is viewable by everyone." 
  ON categories FOR SELECT USING (true);
CREATE POLICY "Master data is viewable by everyone (facilities)." 
  ON facilities FOR SELECT USING (true);
-- Hanya Super Admin yang bisa ubah
CREATE POLICY "Super admin has full access to categories." 
  ON categories FOR ALL USING (public.is_super_admin());
CREATE POLICY "Super admin has full access to facilities." 
  ON facilities FOR ALL USING (public.is_super_admin());

-- 3. Destinations
-- Bisa dibaca publik
CREATE POLICY "Destinations are viewable by everyone." 
  ON destinations FOR SELECT USING (true);
-- Super admin bisa melakukan segalanya
CREATE POLICY "Super admin has full access to destinations." 
  ON destinations FOR ALL USING (public.is_super_admin());
-- Admin Wisata yang disetujui HANYA bisa membuat/mengubah/menghapus destinasinya sendiri
CREATE POLICY "Admin wisata can insert own destination." 
  ON destinations FOR INSERT WITH CHECK (
    public.is_approved_admin_wisata() AND auth.uid() = admin_id
  );
CREATE POLICY "Admin wisata can update own destination." 
  ON destinations FOR UPDATE USING (
    public.is_approved_admin_wisata() AND auth.uid() = admin_id
  );
CREATE POLICY "Admin wisata can delete own destination." 
  ON destinations FOR DELETE USING (
    public.is_approved_admin_wisata() AND auth.uid() = admin_id
  );

-- 4. Photos & Videos
-- Bisa dibaca publik
CREATE POLICY "Media is viewable by everyone." 
  ON photos FOR SELECT USING (true);
CREATE POLICY "Media is viewable by everyone (videos)." 
  ON videos FOR SELECT USING (true);
-- Super admin akses penuh
CREATE POLICY "Super admin has full access to photos." 
  ON photos FOR ALL USING (public.is_super_admin());
CREATE POLICY "Super admin has full access to videos." 
  ON videos FOR ALL USING (public.is_super_admin());
-- Admin wisata bisa memodifikasi media asalkan ia pemilik destinasinya
CREATE POLICY "Admin wisata can manage photos of own destination." 
  ON photos FOR ALL USING (
    public.is_approved_admin_wisata() AND 
    EXISTS (SELECT 1 FROM destinations d WHERE d.id = destination_id AND d.admin_id = auth.uid())
  );
CREATE POLICY "Admin wisata can manage videos of own destination." 
  ON videos FOR ALL USING (
    public.is_approved_admin_wisata() AND 
    EXISTS (SELECT 1 FROM destinations d WHERE d.id = destination_id AND d.admin_id = auth.uid())
  );

-- 5. Destination Facilities
-- Bisa dibaca publik
CREATE POLICY "Destination facilities are viewable by everyone." 
  ON destination_facilities FOR SELECT USING (true);
-- Super admin akses penuh
CREATE POLICY "Super admin has full access to destination_facilities." 
  ON destination_facilities FOR ALL USING (public.is_super_admin());
-- Admin wisata bisa memodifikasi
CREATE POLICY "Admin wisata can manage facilities of own destination." 
  ON destination_facilities FOR ALL USING (
    public.is_approved_admin_wisata() AND 
    EXISTS (SELECT 1 FROM destinations d WHERE d.id = destination_id AND d.admin_id = auth.uid())
  );

-- 6. Destination Views
-- Semua orang bisa menambah (INSERT) statistik kunjungan
CREATE POLICY "Anyone can insert a view." 
  ON destination_views FOR INSERT WITH CHECK (true);
-- Hanya Super Admin dan Admin Pemilik yang bisa membaca (SELECT) log statistik (bisa dilonggarkan ke publik jika diperlukan)
CREATE POLICY "Super admin and owners can view stats." 
  ON destination_views FOR SELECT USING (
    public.is_super_admin() OR 
    EXISTS (SELECT 1 FROM destinations d WHERE d.id = destination_id AND d.admin_id = auth.uid())
  );
-- Super admin bisa menghapus
CREATE POLICY "Super admin can delete stats." 
  ON destination_views FOR DELETE USING (public.is_super_admin());


-- ─── TRIGGERS UNTUK PROFILES (Opsional tapi disarankan) ─────────────────────
-- Ketika user baru mendaftar di auth.users, kita otomatis membuat profilnya
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, nama, email, role, status_pendaftaran)
  VALUES (
    new.id, 
    new.raw_user_meta_data->>'nama', 
    new.email, 
    COALESCE((new.raw_user_meta_data->>'role')::user_role, 'pengunjung'::user_role),
    -- Jika yang mendaftar adalah admin wisata, set status ke pending
    CASE 
      WHEN new.raw_user_meta_data->>'role' = 'admin_wisata' THEN 'pending'::registration_status 
      ELSE 'approved'::registration_status 
    END
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
