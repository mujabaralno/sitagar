import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  // 1. Pastikan user sudah login
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. Pastikan user punya role yang diizinkan
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, status_pendaftaran")
    .eq("id", user.id)
    .single();

  if (!profile) {
    return NextResponse.json({ error: "Profil tidak ditemukan" }, { status: 403 });
  }

  const isSuperAdmin = profile.role === "super_admin";
  const isApprovedAdmin =
    profile.role === "admin_wisata" && profile.status_pendaftaran === "approved";

  if (!isSuperAdmin && !isApprovedAdmin) {
    return NextResponse.json({ error: "Tidak diizinkan" }, { status: 403 });
  }

  // 3. Ambil file dari FormData
  const formData = await request.formData();
  const file = formData.get("file");

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "File tidak ditemukan" }, { status: 400 });
  }

  const isVideo = file.type.startsWith("video/");
  const isImage = file.type.startsWith("image/");

  if (!isVideo && !isImage) {
    return NextResponse.json(
      { error: "Tipe file tidak diizinkan. Gunakan gambar (JPEG, PNG, WebP) atau video (MP4, WebM)." },
      { status: 400 },
    );
  }

  // Validasi ukuran
  const maxSize = isVideo ? 50 * 1024 * 1024 : 5 * 1024 * 1024; // 50MB video, 5MB gambar
  if (file.size > maxSize) {
    return NextResponse.json(
      { error: `Ukuran file melebihi batas ${isVideo ? "50MB" : "5MB"}` },
      { status: 400 },
    );
  }

  // 4. Upload ke Cloudinary via API
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      { error: "Konfigurasi Cloudinary belum lengkap di server." },
      { status: 500 },
    );
  }

  const timestamp = Math.round(Date.now() / 1000);
  const folder = "sitagar";

  // Buat signature
  const signatureString = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const encoder = new TextEncoder();
  const data = encoder.encode(signatureString);
  const hashBuffer = await crypto.subtle.digest("SHA-1", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const signature = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");

  // Kirim ke Cloudinary
  const uploadFormData = new FormData();
  uploadFormData.append("file", file);
  uploadFormData.append("api_key", apiKey);
  uploadFormData.append("timestamp", String(timestamp));
  uploadFormData.append("signature", signature);
  uploadFormData.append("folder", folder);

  const resourceType = isVideo ? "video" : "image";
  const cloudinaryResponse = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
    {
      method: "POST",
      body: uploadFormData,
    },
  );

  if (!cloudinaryResponse.ok) {
    const errorText = await cloudinaryResponse.text();
    console.error("Cloudinary upload error:", errorText);
    return NextResponse.json(
      { error: "Gagal mengunggah file ke Cloudinary." },
      { status: 500 },
    );
  }

  const result = (await cloudinaryResponse.json()) as { secure_url: string };

  return NextResponse.json({ url: result.secure_url });
}
