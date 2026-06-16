"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { RoleSwitcher } from "@/components/role-switcher";
import { Wordmark } from "@/components/wordmark";
import { findActiveHref } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import ToggleMode from "./toggle-mode";

const TAUTAN_PUBLIK = [
  { label: "Beranda", href: "/" },
  { label: "Daftar Wisata", href: "/wisata" },
] as const;

export function PublicNavbar() {
  const pathname = usePathname();
  const aktif = findActiveHref(
    pathname,
    TAUTAN_PUBLIK.map((t) => t.href),
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Wordmark />

        <nav className="ml-6 hidden items-center gap-1 md:flex">
          {TAUTAN_PUBLIK.map((tautan) => (
            <Button
              key={tautan.href}
              asChild
              variant="ghost"
              size="sm"
              className={cn(
                tautan.href === aktif
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground",
              )}
            >
              <Link href={tautan.href}>{tautan.label}</Link>
            </Button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ToggleMode />
          <RoleSwitcher />

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Buka menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Wordmark showSubtitle={false} />
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {TAUTAN_PUBLIK.map((tautan) => (
                  <Button
                    key={tautan.href}
                    asChild
                    variant="ghost"
                    className={cn(
                      "justify-start",
                      tautan.href === aktif
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    <Link href={tautan.href}>{tautan.label}</Link>
                  </Button>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
