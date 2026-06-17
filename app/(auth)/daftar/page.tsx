import { RegisterForm } from "@/components/register-form";
import { Suspense } from "react";

export const metadata = { title: "Daftar Admin Wisata" };

export default function DaftarPage() {
  return (
    <Suspense fallback={<div>Memuat...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
