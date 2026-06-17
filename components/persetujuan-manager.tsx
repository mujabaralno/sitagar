"use client";

import { useMemo, useTransition } from "react";
import { Check, MoreHorizontal, UserRoundCheck, X } from "lucide-react";
import { toast } from "sonner";
import { updatePendaftaranStatus } from "@/app/actions/admin";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatTanggal, inisial } from "@/lib/format";
import type { Profile, StatusPendaftaran } from "@/src/types";

type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

const STATUS_META: Record<
  StatusPendaftaran,
  { label: string; variant: BadgeVariant }
> = {
  pending: { label: "Menunggu", variant: "secondary" },
  approved: { label: "Disetujui", variant: "default" },
  rejected: { label: "Ditolak", variant: "destructive" },
};

export function PersetujuanManager({ awal }: { awal: Profile[] }) {
  const [isPending, startTransition] = useTransition();

  // Pending dulu, lalu urut berdasarkan tanggal daftar terbaru.
  const terurut = useMemo(() => {
    const bobot: Record<StatusPendaftaran, number> = {
      pending: 0,
      approved: 1,
      rejected: 2,
    };
    return [...awal].sort((a, b) => {
      if (bobot[a.statusPendaftaran] !== bobot[b.statusPendaftaran]) {
        return bobot[a.statusPendaftaran] - bobot[b.statusPendaftaran];
      }
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [awal]);

  const jumlahPending = awal.filter(
    (r) => r.statusPendaftaran === "pending",
  ).length;

  function ubahStatus(profil: Profile, status: StatusPendaftaran) {
    startTransition(async () => {
      const res = await updatePendaftaranStatus(profil.id, status);
      if (res.error) {
        toast.error("Gagal mengubah status", { description: res.error });
      } else {
        const pesan =
          status === "approved"
            ? "Pendaftaran disetujui"
            : status === "rejected"
              ? "Pendaftaran ditolak"
              : "Status dikembalikan ke menunggu";
        toast.success(pesan, { description: profil.nama });
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="font-mono text-xs tracking-wide text-muted-foreground tabular-nums">
        {jumlahPending} menunggu persetujuan
      </p>

      <div className="rounded-xl border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pendaftar</TableHead>
              <TableHead className="hidden sm:table-cell">Daftar</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-0 text-right">
                <span className="sr-only">Aksi</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {terurut.map((profil) => {
              const meta = STATUS_META[profil.statusPendaftaran];
              const pending = profil.statusPendaftaran === "pending";
              return (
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
                  <TableCell className="hidden font-mono text-xs text-muted-foreground sm:table-cell">
                    {formatTanggal(profil.createdAt)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={meta.variant}>{meta.label}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {pending ? (
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => ubahStatus(profil, "rejected")}
                        >
                          <X />
                          Tolak
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => ubahStatus(profil, "approved")}
                        >
                          <Check />
                          Setujui
                        </Button>
                      </div>
                    ) : (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`Ubah status ${profil.nama}`}
                          >
                            <MoreHorizontal />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            disabled={profil.statusPendaftaran === "approved"}
                            onSelect={() => ubahStatus(profil, "approved")}
                          >
                            <Check />
                            Setujui
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            disabled={profil.statusPendaftaran === "rejected"}
                            onSelect={() => ubahStatus(profil, "rejected")}
                          >
                            <X />
                            Tolak
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {awal.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
            <UserRoundCheck className="size-6" />
          </span>
          <p className="text-sm text-muted-foreground">
            Belum ada pendaftaran Admin Wisata.
          </p>
        </div>
      ) : null}
    </div>
  );
}
