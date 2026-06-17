"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { loginSchema, registerSchema, type LoginInput, type RegisterInput } from "@/lib/schema";

export async function loginAction(data: LoginInput) {
  const result = loginSchema.safeParse(data);

  if (!result.success) {
    return { error: "Data masukan tidak valid." };
  }

  try {
    const supabase = await createClient();

    const { error, data: authData } = await supabase.auth.signInWithPassword({
      email: result.data.email,
      password: result.data.password,
    });

    if (error) {
      const msg = typeof error.message === 'string' && error.message !== '[object Object]' && error.message !== '{}' 
        ? error.message 
        : "Gagal masuk. Periksa kembali email dan password Anda.";
      return { error: msg };
    }

    // Get the user's role to redirect properly
    if (authData.user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", authData.user.id)
        .single();

      if (profile) {
        if (profile.role === "super_admin") {
          redirect("/superadmin");
        } else {
          redirect("/admin");
        }
      }
    }
  } catch (err: any) {
    if (err.message && err.message === "NEXT_REDIRECT") {
      throw err; // biarkan next/navigation redirect bekerja
    }
    console.error("Login error:", err);
    return { error: err.message || "Terjadi kesalahan internal sistem." };
  }

  redirect("/");
}

export async function registerAction(data: RegisterInput) {
  const result = registerSchema.safeParse(data);

  if (!result.success) {
    return { error: "Data masukan tidak valid." };
  }

  try {
    const supabase = await createClient();

    const { error } = await supabase.auth.signUp({
      email: result.data.email,
      password: result.data.password,
      options: {
        data: {
          nama: result.data.nama,
          role: "admin_wisata", // Semua pendaftar baru dari sini adalah calon admin wisata
        },
      },
    });

    if (error) {
      const msg = typeof error.message === 'string' && error.message !== '[object Object]' && error.message !== '{}' 
        ? error.message 
        : "Gagal mendaftar. Terjadi kendala saat menyimpan profil (kemungkinan trigger database error).";
      return { error: msg };
    }
  } catch (err: any) {
    if (err.message && err.message === "NEXT_REDIRECT") {
      throw err;
    }
    console.error("Register error:", err);
    return { error: err.message || "Terjadi kesalahan internal sistem." };
  }

  redirect("/daftar?status=success");
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  
  revalidatePath("/", "layout");
  redirect("/masuk");
}
