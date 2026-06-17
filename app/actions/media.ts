"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { photoSchema, videoSchema, type PhotoInput, type VideoInput } from "@/lib/schema";

// Helper untuk mengecek autentikasi dan mendapatkan klien supabase
async function getAuthClient() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  return { supabase, user };
}

export async function addPhoto(data: PhotoInput) {
  try {
    const { supabase } = await getAuthClient();

    const result = photoSchema.safeParse(data);
    if (!result.success) {
      const firstError = result.error.issues[0];
      return { error: firstError?.message ?? "Data tidak valid." };
    }

    const { error } = await supabase.from("photos").insert({
      destination_id: data.destinationId,
      url: data.url,
      caption: data.caption,
    });

    if (error) {
      console.error("Supabase Error (addPhoto):", error);
      return { error: "Gagal menambahkan foto. Pastikan Anda memiliki hak akses untuk destinasi ini." };
    }

    revalidatePath("/admin/wisata");
    revalidatePath("/superadmin/wisata");
    revalidatePath(`/wisata/${data.destinationId}`);

    return { success: true };
  } catch (error: any) {
    return { error: error.message || "Terjadi kesalahan pada server." };
  }
}

export async function deletePhoto(id: string) {
  try {
    const { supabase } = await getAuthClient();

    const { error } = await supabase.from("photos").delete().eq("id", id);

    if (error) {
      console.error("Supabase Error (deletePhoto):", error);
      return { error: "Gagal menghapus foto. Pastikan Anda memiliki hak akses." };
    }

    revalidatePath("/admin/wisata");
    revalidatePath("/superadmin/wisata");

    return { success: true };
  } catch (error: any) {
    return { error: error.message || "Terjadi kesalahan pada server." };
  }
}

export async function addVideo(data: VideoInput) {
  try {
    const { supabase } = await getAuthClient();

    const result = videoSchema.safeParse(data);
    if (!result.success) {
      const firstError = result.error.issues[0];
      return { error: firstError?.message ?? "Data tidak valid." };
    }

    const { error } = await supabase.from("videos").insert({
      destination_id: data.destinationId,
      url: data.url,
      judul: data.judul,
    });

    if (error) {
      console.error("Supabase Error (addVideo):", error);
      return { error: "Gagal menambahkan video. Pastikan Anda memiliki hak akses untuk destinasi ini." };
    }

    revalidatePath("/admin/wisata");
    revalidatePath("/superadmin/wisata");
    revalidatePath(`/wisata/${data.destinationId}`);

    return { success: true };
  } catch (error: any) {
    return { error: error.message || "Terjadi kesalahan pada server." };
  }
}

export async function deleteVideo(id: string) {
  try {
    const { supabase } = await getAuthClient();

    const { error } = await supabase.from("videos").delete().eq("id", id);

    if (error) {
      console.error("Supabase Error (deleteVideo):", error);
      return { error: "Gagal menghapus video. Pastikan Anda memiliki hak akses." };
    }

    revalidatePath("/admin/wisata");
    revalidatePath("/superadmin/wisata");

    return { success: true };
  } catch (error: any) {
    return { error: error.message || "Terjadi kesalahan pada server." };
  }
}
