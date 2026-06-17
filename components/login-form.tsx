"use client";

import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn } from "lucide-react";
import Link from "next/link";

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
import { loginAction } from "@/app/actions/auth";
import { loginSchema, type LoginInput } from "@/lib/schema";

export function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(data: LoginInput) {
    setErrorMsg(null);
    startTransition(async () => {
      const res = await loginAction(data);
      if (res?.error) {
        setErrorMsg(typeof res?.error === "string" ? res.error : JSON.stringify(res.error));
      }
    });
  }

  return (
    <Card className="border-border shadow-sm">
      <CardHeader className="items-center text-center pb-4">
        <span className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
          <LogIn className="size-5" />
        </span>
        <CardTitle className="font-heading text-xl">Masuk</CardTitle>
        <CardDescription>Masuk untuk mengelola destinasi Anda.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="admin@garut.go.id" {...field} />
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
              {isPending ? "Sedang masuk..." : "Masuk"}
            </Button>
          </form>
        </Form>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          Belum punya akun?{" "}
          <Link
            href="/daftar"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Daftar Admin Wisata
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
