import Link from "next/link";
import { LogIn } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = { title: "Masuk" };

export default function MasukPage() {
  return (
    <Card>
      <CardHeader className="items-center text-center">
        <span className="mb-2 flex size-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          <LogIn className="size-5" />
        </span>
        <CardTitle className="font-heading text-xl">Masuk ke SITAGAR</CardTitle>
        <CardDescription>
          Halaman login pengelola dibangun pada Fase 1 — Autentikasi & Peran.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center text-sm text-muted-foreground">
        Belum punya akun?{" "}
        <Link href="/daftar" className="font-medium text-primary underline-offset-4 hover:underline">
          Daftar sebagai Admin Wisata
        </Link>
      </CardContent>
    </Card>
  );
}
