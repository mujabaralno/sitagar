"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { destinasiSchema, type DestinasiInput } from "@/lib/schema";

// ─── Helpers ────────────────────────────────────────────────────────────────

async function getAuthUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

async function getUserRole(userId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("role, status_pendaftaran")
    .eq("id", userId)
    .single();
  return data;
}

function revalidateDestinasiPaths() {
  revalidatePath("/admin/wisata");
  revalidatePath("/superadmin/wisata");
  revalidatePath("/wisata");
  revalidatePath("/");
}

// ─── CRUD ───────────────────────────────────────────────────────────────────

export async function addDestinasi(data: DestinasiInput) {
  const result = destinasiSchema.safeParse(data);
  if (!result.success) {
    const firstError = result.error.issues[0];
    return { error: firstError?.message ?? "Data tidak valid." };
  }

  const user = await getAuthUser();
  if (!user) return { error: "Anda harus masuk terlebih dahulu." };

  const profile = await getUserRole(user.id);
  if (!profile) return { error: "Profil tidak ditemukan." };

  // Hanya approved admin_wisata atau super_admin yang boleh
  const isSuperAdmin = profile.role === "super_admin";
  const isApprovedAdmin =
    profile.role === "admin_wisata" && profile.status_pendaftaran === "approved";

  if (!isSuperAdmin && !isApprovedAdmin) {
    return { error: "Anda tidak memiliki izin untuk menambahkan destinasi." };
  }

  const supabase = await createClient();
  const { data: newDestinasi, error } = await supabase.from("destinations").insert({
    nama: result.data.nama,
    deskripsi: result.data.deskripsi,
    thumbnail_url: result.data.thumbnailUrl,
    harga_tiket: result.data.hargaTiket,
    jam_operasional: result.data.jamOperasional,
    alamat: result.data.alamat,
    lat: result.data.lat,
    lng: result.data.lng,
    category_id: result.data.kategoriId,
    admin_id: user.id,
  }).select("id").single();

  if (error) return { error: error.message };

  if (result.data.fasilitasIds && result.data.fasilitasIds.length > 0) {
    const facilitiesData = result.data.fasilitasIds.map((fId) => ({
      destination_id: newDestinasi.id,
      facility_id: fId,
    }));
    await supabase.from("destination_facilities").insert(facilitiesData);
  }

  revalidateDestinasiPaths();
  return { success: true, id: newDestinasi.id };
}

export async function updateDestinasi(id: string, data: DestinasiInput) {
  const result = destinasiSchema.safeParse(data);
  if (!result.success) {
    const firstError = result.error.issues[0];
    return { error: firstError?.message ?? "Data tidak valid." };
  }

  const user = await getAuthUser();
  if (!user) return { error: "Anda harus masuk terlebih dahulu." };

  const profile = await getUserRole(user.id);
  if (!profile) return { error: "Profil tidak ditemukan." };

  const isSuperAdmin = profile.role === "super_admin";
  const isApprovedAdmin =
    profile.role === "admin_wisata" && profile.status_pendaftaran === "approved";

  if (!isSuperAdmin && !isApprovedAdmin) {
    return { error: "Anda tidak memiliki izin untuk mengubah destinasi." };
  }

  const supabase = await createClient();

  // Jika bukan super admin, pastikan destinasi ini miliknya
  if (!isSuperAdmin) {
    const { data: existing } = await supabase
      .from("destinations")
      .select("admin_id")
      .eq("id", id)
      .single();

    if (!existing || existing.admin_id !== user.id) {
      return { error: "Anda hanya boleh mengubah destinasi milik Anda sendiri." };
    }
  }

  const { error } = await supabase
    .from("destinations")
    .update({
      nama: result.data.nama,
      deskripsi: result.data.deskripsi,
      thumbnail_url: result.data.thumbnailUrl,
      harga_tiket: result.data.hargaTiket,
      jam_operasional: result.data.jamOperasional,
      alamat: result.data.alamat,
      lat: result.data.lat,
      lng: result.data.lng,
      category_id: result.data.kategoriId,
    })
    .eq("id", id);

  if (error) return { error: error.message };

  // Update fasilitas: hapus yang lama, insert yang baru
  await supabase.from("destination_facilities").delete().eq("destination_id", id);
  if (result.data.fasilitasIds && result.data.fasilitasIds.length > 0) {
    const facilitiesData = result.data.fasilitasIds.map((fId) => ({
      destination_id: id,
      facility_id: fId,
    }));
    await supabase.from("destination_facilities").insert(facilitiesData);
  }

  revalidateDestinasiPaths();
  return { success: true };
}

export async function deleteDestinasi(id: string) {
  const user = await getAuthUser();
  if (!user) return { error: "Anda harus masuk terlebih dahulu." };

  const profile = await getUserRole(user.id);
  if (!profile) return { error: "Profil tidak ditemukan." };

  const isSuperAdmin = profile.role === "super_admin";
  const isApprovedAdmin =
    profile.role === "admin_wisata" && profile.status_pendaftaran === "approved";

  if (!isSuperAdmin && !isApprovedAdmin) {
    return { error: "Anda tidak memiliki izin untuk menghapus destinasi." };
  }

  const supabase = await createClient();

  // Jika bukan super admin, pastikan destinasi ini miliknya
  if (!isSuperAdmin) {
    const { data: existing } = await supabase
      .from("destinations")
      .select("admin_id")
      .eq("id", id)
      .single();

    if (!existing || existing.admin_id !== user.id) {
      return { error: "Anda hanya boleh menghapus destinasi milik Anda sendiri." };
    }
  }

  const { error } = await supabase.from("destinations").delete().eq("id", id);

  if (error) return { error: error.message };

  revalidateDestinasiPaths();
  return { success: true };
}
