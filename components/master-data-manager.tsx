"use client";

import { useState } from "react";
import { MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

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
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getIcon, ICON_OPTIONS } from "@/lib/icon-map";
import { cn } from "@/lib/utils";
import type { MasterItem } from "@/src/types";

interface FormState {
  nama: string;
  ikon: string;
}

const FORM_KOSONG: FormState = { nama: "", ikon: "" };

export function MasterDataManager({
  awal,
  label,
  idPrefix,
}: {
  awal: MasterItem[];
  /** Nama entitas, mis. "Kategori" atau "Fasilitas". */
  label: string;
  /** Prefix id untuk item baru, mis. "kat" atau "fas". */
  idPrefix: string;
}) {
  const [rows, setRows] = useState<MasterItem[]>(awal);
  const [dialogTerbuka, setDialogTerbuka] = useState(false);
  const [sedangUbah, setSedangUbah] = useState<MasterItem | null>(null);
  const [hapusTarget, setHapusTarget] = useState<MasterItem | null>(null);
  const [form, setForm] = useState<FormState>(FORM_KOSONG);

  const labelLower = label.toLowerCase();
  const valid = form.nama.trim() !== "" && form.ikon !== "";

  function bukaTambah() {
    setSedangUbah(null);
    setForm(FORM_KOSONG);
    setDialogTerbuka(true);
  }

  function bukaUbah(item: MasterItem) {
    setSedangUbah(item);
    setForm({ nama: item.nama, ikon: item.ikon });
    setDialogTerbuka(true);
  }

  function simpan() {
    if (!valid) {
      return;
    }
    if (sedangUbah) {
      setRows((prev) =>
        prev.map((r) =>
          r.id === sedangUbah.id
            ? { ...r, nama: form.nama.trim(), ikon: form.ikon }
            : r,
        ),
      );
      toast.success("Perubahan disimpan", { description: form.nama.trim() });
    } else {
      const baru: MasterItem = {
        id: `${idPrefix}-local-${Date.now()}`,
        nama: form.nama.trim(),
        ikon: form.ikon,
        jumlah: 0,
      };
      setRows((prev) => [...prev, baru]);
      toast.success(`${label} ditambahkan`, { description: baru.nama });
    }
    setDialogTerbuka(false);
  }

  function hapus() {
    if (!hapusTarget) {
      return;
    }
    setRows((prev) => prev.filter((r) => r.id !== hapusTarget.id));
    toast.success(`${label} dihapus`, { description: hapusTarget.nama });
    setHapusTarget(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-xs tracking-wide text-muted-foreground tabular-nums">
          {rows.length} {labelLower}
        </p>
        <Button onClick={bukaTambah}>
          <Plus />
          Tambah {label}
        </Button>
      </div>

      <div className="rounded-xl border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama</TableHead>
              <TableHead className="text-right">Dipakai</TableHead>
              <TableHead className="w-0">
                <span className="sr-only">Aksi</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((item) => {
              const Icon = getIcon(item.ikon);
              return (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                        <Icon className="size-4" />
                      </span>
                      <span className="font-medium">{item.nama}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm text-muted-foreground tabular-nums">
                    {item.jumlah} destinasi
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Aksi untuk ${item.nama}`}
                        >
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => bukaUbah(item)}>
                          <Pencil />
                          Ubah
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onSelect={() => setHapusTarget(item)}
                        >
                          <Trash2 />
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Dialog tambah / ubah */}
      <Dialog open={dialogTerbuka} onOpenChange={setDialogTerbuka}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading">
              {sedangUbah ? `Ubah ${label}` : `Tambah ${label}`}
            </DialogTitle>
            <DialogDescription>
              Perubahan hanya tersimpan sementara di prototipe ini.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4 py-1">
            <div className="flex flex-col gap-2">
              <Label htmlFor="nama">Nama {labelLower}</Label>
              <Input
                id="nama"
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                placeholder={`mis. nama ${labelLower}`}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Ikon</Label>
              <div
                role="radiogroup"
                aria-label="Pilih ikon"
                className="grid grid-cols-6 gap-2"
              >
                {ICON_OPTIONS.map(({ nama, Icon }) => {
                  const terpilih = form.ikon === nama;
                  return (
                    <button
                      key={nama}
                      type="button"
                      role="radio"
                      aria-checked={terpilih}
                      aria-label={nama}
                      onClick={() => setForm({ ...form, ikon: nama })}
                      className={cn(
                        "flex aspect-square items-center justify-center rounded-lg border outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                        terpilih
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground hover:bg-muted",
                      )}
                    >
                      <Icon className="size-4" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogTerbuka(false)}>
              Batal
            </Button>
            <Button onClick={simpan} disabled={!valid}>
              {sedangUbah ? "Simpan perubahan" : "Tambah"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
              Hapus {labelLower}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {hapusTarget
                ? hapusTarget.jumlah > 0
                  ? `"${hapusTarget.nama}" dipakai oleh ${hapusTarget.jumlah} destinasi. Pada prototipe ini perubahan tidak permanen.`
                  : `"${hapusTarget.nama}" akan dihapus. Pada prototipe ini perubahan tidak permanen.`
                : null}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={hapus}>
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
