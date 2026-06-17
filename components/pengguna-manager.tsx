"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { updateUserRole } from "@/app/actions/admin";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatTanggal, inisial } from "@/lib/format";
import { ROLE_CONFIG, ROLE_ORDER } from "@/lib/navigation";
import type { Profile } from "@/src/types";

export function PenggunaManager({ awal }: { awal: Profile[] }) {
  const [isPending, startTransition] = useTransition();

  function ubahPeran(id: string, nilai: string) {
    const peran = ROLE_ORDER.find((r) => r === nilai);
    if (!peran) return;
    
    startTransition(async () => {
      const res = await updateUserRole(id, peran);
      if (res.error) {
        toast.error("Gagal mengubah peran", { description: res.error });
      } else {
        const profil = awal.find((r) => r.id === id);
        toast.success("Peran diperbarui", {
          description: `${profil?.nama ?? "Pengguna"} → ${ROLE_CONFIG[peran].label}`,
        });
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="font-mono text-xs tracking-wide text-muted-foreground tabular-nums">
        {awal.length} pengguna
      </p>

      <div className="rounded-xl border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pengguna</TableHead>
              <TableHead className="hidden md:table-cell">Bergabung</TableHead>
              <TableHead className="hidden sm:table-cell">Status</TableHead>
              <TableHead className="text-right">Peran</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {awal.map((profil) => (
              <TableRow key={profil.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="size-9">
                      <AvatarFallback className="text-xs">
                        {inisial(profil.nama)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-col">
                      <span className="font-medium">{profil.nama}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {profil.email}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden font-mono text-xs text-muted-foreground md:table-cell">
                  {formatTanggal(profil.createdAt)}
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  {profil.role === "admin_wisata" ? (
                    <Badge variant="secondary">
                      {profil.statusPendaftaran === "approved"
                        ? "Disetujui"
                        : profil.statusPendaftaran === "pending"
                          ? "Menunggu"
                          : "Ditolak"}
                    </Badge>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Select
                    value={profil.role}
                    onValueChange={(v) => ubahPeran(profil.id, v)}
                  >
                    <SelectTrigger
                      className="ml-auto w-44"
                      aria-label={`Peran ${profil.nama}`}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ROLE_ORDER.map((peran) => (
                        <SelectItem key={peran} value={peran}>
                          {ROLE_CONFIG[peran].label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
