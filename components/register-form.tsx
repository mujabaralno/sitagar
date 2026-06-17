"use client";

import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { registerAction } from "@/app/actions/auth";
import { registerSchema, type RegisterInput } from "@/lib/schema";

export function RegisterForm() {
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const status = searchParams?.get("status");

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      nama: "",
      email: "",
      password: "",
    },
  });

  function onSubmit(data: RegisterInput) {
    setErrorMsg(null);
    startTransition(async () => {
      const res = await registerAction(data);
      console.log("Response dari registerAction:", res);
      if (res?.error) {
        setErrorMsg(`Tipe: ${typeof res.error}, Isi res: ${JSON.stringify(res)}`);
      }
    });
  }

  if (status === "success" || status === "pending") {
    return (
      <Card className="border-border shadow-sm">
        <CardHeader className="items-center text-center pb-4">
          <span className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
            <UserPlus className="size-5" />
          </span>
          <CardTitle className="font-heading text-xl">Menunggu Persetujuan</CardTitle>
          <CardDescription>
            Akun Anda berhasil didaftarkan namun saat ini masih berstatus <strong>pending</strong>.
            Super Admin akan meninjau pendaftaran Anda. Silakan hubungi dinas terkait jika butuh persetujuan cepat.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Button variant="outline" asChild>
            <Link href="/">Kembali ke Beranda</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border shadow-sm">
      <CardHeader className="items-center text-center pb-4">
        <span className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
          <UserPlus className="size-5" />
        </span>
        <CardTitle className="font-heading text-xl">Daftar Admin Wisata</CardTitle>
        <CardDescription>Daftar untuk mengelola destinasi wisata.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="nama"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Lengkap / Instansi</FormLabel>
                  <FormControl>
                    <Input placeholder="Pengelola Wisata Alam..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="admin@contoh.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {errorMsg ? (
              <div className="rounded-md bg-destructive/15 px-3 py-2 text-sm font-medium text-destructive">
                {errorMsg}
              </div>
            ) : null}

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Mendaftar..." : "Daftar"}
            </Button>
          </form>
        </Form>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          Sudah punya akun?{" "}
          <Link
            href="/masuk"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Masuk di sini
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
