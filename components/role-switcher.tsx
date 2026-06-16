"use client";

import { Check, ChevronsUpDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useRole } from "@/hooks/use-role";
import { ROLE_CONFIG, ROLE_ORDER } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * Signature element prototipe: pengalih peran tanpa login.
 * Menampilkan peran aktif dan memungkinkan berpindah tampilan sebagai
 * Pengunjung / Admin Wisata / Super Admin.
 */
export function RoleSwitcher() {
  const { role, switchRole } = useRole();
  const aktif = ROLE_CONFIG[role];
  const Icon = aktif.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-9 gap-2 px-2 sm:px-2.5">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Icon className="size-3.5" />
          </span>
          <span className="hidden flex-col items-start leading-none sm:flex">
            <span className="font-mono text-[0.65rem] tracking-wide text-muted-foreground">
              MODE PROTOTIPE
            </span>
            <span className="text-sm font-medium">{aktif.label}</span>
          </span>
          <ChevronsUpDown className="size-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="font-mono text-[0.65rem] tracking-wide text-muted-foreground">
          LIHAT SEBAGAI
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {ROLE_ORDER.map((kunci) => {
          const cfg = ROLE_CONFIG[kunci];
          const ItemIcon = cfg.icon;
          const terpilih = kunci === role;
          return (
            <DropdownMenuItem
              key={kunci}
              onSelect={() => switchRole(kunci)}
              className="gap-3 py-2"
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-md",
                  terpilih
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground",
                )}
              >
                <ItemIcon className="size-4" />
              </span>
              <span className="flex flex-1 flex-col leading-tight">
                <span className="text-sm font-medium">{cfg.label}</span>
                <span className="text-xs text-muted-foreground">
                  {cfg.deskripsi}
                </span>
              </span>
              {terpilih ? <Check className="size-4 shrink-0" /> : null}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
