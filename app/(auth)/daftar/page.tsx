import Link from "next/link";
import { UserPlus } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = { title: "Daftar Admin Wisata" };

export default function DaftarPage() {
  return (
    <Card>
      <CardHeader className="items-center text-center">
        <span className="mb-2 flex size-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          <UserPlus className="size-5" />
        </span>
        <CardTitle className="font-heading text-xl">Daftar Admin Wisata</CardTitle>
        <CardDescription>
          Setelah mendaftar, akun berstatus menunggu hingga disetujui Super Admin.
          Formulir dibangun pada Fase 1 — Autentikasi & Peran.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center text-sm text-muted-foreground">
        Sudah punya akun?{" "}
        <Link href="/masuk" className="font-medium text-primary underline-offset-4 hover:underline">
          Masuk di sini
        </Link>
      </CardContent>
    </Card>
  );
}
