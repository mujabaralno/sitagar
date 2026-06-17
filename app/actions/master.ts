"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { masterDataSchema, type MasterDataInput } from "@/lib/schema";

async function isSuperAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  return profile?.role === "super_admin";
}

// ─── Kategori ───────────────────────────────────────────────────────────────

export async function addKategori(data: MasterDataInput) {
  const result = masterDataSchema.safeParse(data);
  if (!result.success) return { error: "Data tidak valid." };

  if (!(await isSuperAdmin())) return { error: "Akses ditolak." };

  const supabase = await createClient();
  const { error } = await supabase.from("categories").insert({
    nama: result.data.nama,
    ikon: result.data.ikon,
  });

  if (error) return { error: error.message };

  revalidatePath("/superadmin/kategori");
  return { success: true };
}

export async function updateKategori(id: string, data: MasterDataInput) {
  const result = masterDataSchema.safeParse(data);
  if (!result.success) return { error: "Data tidak valid." };

  if (!(await isSuperAdmin())) return { error: "Akses ditolak." };

  const supabase = await createClient();
  const { error } = await supabase
    .from("categories")
    .update({
      nama: result.data.nama,
      ikon: result.data.ikon,
    })
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/superadmin/kategori");
  return { success: true };
}

export async function deleteKategori(id: string) {
  if (!(await isSuperAdmin())) return { error: "Akses ditolak." };

  const supabase = await createClient();
  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) {
    if (error.code === "23503") {
      return { error: "Kategori tidak dapat dihapus karena masih digunakan oleh destinasi wisata." };
    }
    return { error: error.message };
  }

  revalidatePath("/superadmin/kategori");
  return { success: true };
}

// ─── Fasilitas ──────────────────────────────────────────────────────────────

export async function addFasilitas(data: MasterDataInput) {
  const result = masterDataSchema.safeParse(data);
  if (!result.success) return { error: "Data tidak valid." };

  if (!(await isSuperAdmin())) return { error: "Akses ditolak." };

  const supabase = await createClient();
  const { error } = await supabase.from("facilities").insert({
    nama: result.data.nama,
    ikon: result.data.ikon,
  });

  if (error) return { error: error.message };

  revalidatePath("/superadmin/fasilitas");
  return { success: true };
}

export async function updateFasilitas(id: string, data: MasterDataInput) {
  const result = masterDataSchema.safeParse(data);
  if (!result.success) return { error: "Data tidak valid." };

  if (!(await isSuperAdmin())) return { error: "Akses ditolak." };

  const supabase = await createClient();
  const { error } = await supabase
    .from("facilities")
    .update({
      nama: result.data.nama,
      ikon: result.data.ikon,
    })
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/superadmin/fasilitas");
  return { success: true };
}

export async function deleteFasilitas(id: string) {
  if (!(await isSuperAdmin())) return { error: "Akses ditolak." };

  const supabase = await createClient();
  const { error } = await supabase.from("facilities").delete().eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/superadmin/fasilitas");
  return { success: true };
}
