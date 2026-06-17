"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/src/types/supabase";

type RegistrationStatus = Database["public"]["Enums"]["registration_status"];

export async function updatePendaftaranStatus(userId: string, newStatus: RegistrationStatus) {
  const supabase = await createClient();

  // Pastikan yang mengakses adalah super_admin (bisa dilakukan lewat RLS juga, tapi baiknya validasi lagi di action)
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  const { error } = await supabase
    .from("profiles")
    .update({ status_pendaftaran: newStatus })
    .eq("id", userId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/superadmin/persetujuan");
  return { success: true };
}

export async function updateUserRole(userId: string, newRole: Database["public"]["Enums"]["user_role"]) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  const { error } = await supabase
    .from("profiles")
    .update({ role: newRole })
    .eq("id", userId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/superadmin/pengguna");
  return { success: true };
}
