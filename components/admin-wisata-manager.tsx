"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPinned, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { deleteDestinasi } from "@/app/actions/destinasi";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
import { formatRupiah } from "@/lib/format";
import type { DestinasiCard, Kategori } from "@/src/types";

export function AdminWisataManager({
  awal,
}: {
  awal: DestinasiCard[];
  kategori: Kategori[];
}) {
  const rows = awal;
  const router = useRouter();
  const [hapusTarget, setHapusTarget] = useState<DestinasiCard | null>(null);
  const [isPending, startTransition] = useTransition();

  function hapus() {
    if (!hapusTarget) return;

    startTransition(async () => {
      const res = await deleteDestinasi(hapusTarget.id);
      if (res.error) {
        toast.error("Gagal menghapus", { description: res.error });
      } else {
        toast.success("Destinasi dihapus", { description: hapusTarget.nama });
        setHapusTarget(null);
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-xs tracking-wide text-muted-foreground tabular-nums">
          {rows.length} destinasi
        </p>
        <Button asChild>
          <Link href="/admin/wisata/tambah">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Wisata
          </Link>
        </Button>
      </div>

      {rows.length > 0 ? (
        <div className="rounded-xl border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Destinasi</TableHead>
                <TableHead className="hidden sm:table-cell">Kategori</TableHead>
                <TableHead className="text-right">Harga</TableHead>
                <TableHead className="hidden md:table-cell">Jam</TableHead>
                <TableHead className="w-0">
                  <span className="sr-only">Aksi</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((d) => (
                <TableRow key={d.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={d.thumbnailUrl}
                        alt={d.nama}
                        width={56}
                        height={40}
                        className="h-10 w-14 shrink-0 rounded-md object-cover"
                      />
                      <div className="flex min-w-0 flex-col">
                        <span className="font-medium">{d.nama}</span>
                        <span className="truncate text-xs text-muted-foreground">
                          {d.alamat}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="secondary">{d.kategori.nama}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm tabular-nums">
                    {formatRupiah(d.hargaTiket)}
                  </TableCell>
                  <TableCell className="hidden font-mono text-xs text-muted-foreground md:table-cell">
                    {d.jamOperasional}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Aksi untuk ${d.nama}`}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => router.push(`/admin/wisata/${d.id}/edit`)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Ubah
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onSelect={() => setHapusTarget(d)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border py-16 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
            <MapPinned className="size-6" />
          </span>
          <div className="flex max-w-sm flex-col gap-1.5">
            <h2 className="font-heading text-lg font-semibold tracking-tight">
              Belum ada destinasi
            </h2>
            <p className="text-sm text-muted-foreground">
              Tambahkan destinasi pertama Anda untuk mulai mengelolanya.
            </p>
          </div>
          <Button asChild>
            <Link href="/admin/wisata/tambah">
              <Plus className="mr-2 h-4 w-4" />
              Tambah Wisata
            </Link>
          </Button>
        </div>
      )}

      {/* Konfirmasi hapus */}
      <AlertDialog
        open={hapusTarget !== null}
        onOpenChange={(terbuka) => {
          if (!terbuka) {
            setHapusTarget(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-heading">
              Hapus destinasi?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {hapusTarget
                ? `Apakah Anda yakin ingin menghapus "${hapusTarget.nama}"? Tindakan ini tidak dapat dibatalkan.`
                : null}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={hapus} disabled={isPending}>
              {isPending ? "Menghapus…" : "Hapus"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
