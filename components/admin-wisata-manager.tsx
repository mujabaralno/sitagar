"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPinned, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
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
import { Textarea } from "@/components/ui/textarea";
import { formatRupiah } from "@/lib/format";
import type { DestinasiCard, Kategori } from "@/src/types";

interface FormState {
  nama: string;
  kategoriId: string;
  hargaTiket: string;
  jamOperasional: string;
  alamat: string;
  deskripsi: string;
  thumbnailUrl: string;
}

const FORM_KOSONG: FormState = {
  nama: "",
  kategoriId: "",
  hargaTiket: "",
  jamOperasional: "",
  alamat: "",
  deskripsi: "",
  thumbnailUrl: "",
};

function dariBaris(d: DestinasiCard): FormState {
  return {
    nama: d.nama,
    kategoriId: d.kategoriId,
    hargaTiket: String(d.hargaTiket),
    jamOperasional: d.jamOperasional,
    alamat: d.alamat,
    deskripsi: d.deskripsi,
    thumbnailUrl: d.thumbnailUrl,
  };
}

export function AdminWisataManager({
  awal,
  kategori,
  adminId,
}: {
  awal: DestinasiCard[];
  kategori: Kategori[];
  adminId: string;
}) {
  const [rows, setRows] = useState<DestinasiCard[]>(awal);
  const [dialogTerbuka, setDialogTerbuka] = useState(false);
  const [sedangUbah, setSedangUbah] = useState<DestinasiCard | null>(null);
  const [hapusTarget, setHapusTarget] = useState<DestinasiCard | null>(null);
  const [form, setForm] = useState<FormState>(FORM_KOSONG);

  const valid = form.nama.trim() !== "" && form.kategoriId !== "";

  function bukaTambah() {
    setSedangUbah(null);
    setForm(FORM_KOSONG);
    setDialogTerbuka(true);
  }

  function bukaUbah(d: DestinasiCard) {
    setSedangUbah(d);
    setForm(dariBaris(d));
    setDialogTerbuka(true);
  }

  function simpan() {
    const kat = kategori.find((k) => k.id === form.kategoriId);
    if (form.nama.trim() === "" || !kat) {
      return;
    }
    const harga = Math.max(0, Number(form.hargaTiket) || 0);

    if (sedangUbah) {
      setRows((prev) =>
        prev.map((r) =>
          r.id === sedangUbah.id
            ? {
                ...r,
                nama: form.nama.trim(),
                deskripsi: form.deskripsi.trim(),
                thumbnailUrl: form.thumbnailUrl.trim() || r.thumbnailUrl,
                hargaTiket: harga,
                jamOperasional: form.jamOperasional.trim() || r.jamOperasional,
                alamat: form.alamat.trim() || r.alamat,
                kategoriId: kat.id,
                kategori: kat,
              }
            : r,
        ),
      );
      toast.success("Perubahan disimpan", { description: form.nama.trim() });
    } else {
      const id = `dst-local-${Date.now()}`;
      const baru: DestinasiCard = {
        id,
        nama: form.nama.trim(),
        deskripsi: form.deskripsi.trim(),
        thumbnailUrl:
          form.thumbnailUrl.trim() ||
          `https://picsum.photos/seed/${id}/1200/800`,
        hargaTiket: harga,
        jamOperasional: form.jamOperasional.trim() || "08.00–17.00 WIB",
        alamat: form.alamat.trim() || "Kabupaten Garut, Jawa Barat",
        lat: -7.2278,
        lng: 107.9087,
        kategoriId: kat.id,
        adminId,
        createdAt: new Date().toISOString(),
        kategori: kat,
      };
      setRows((prev) => [baru, ...prev]);
      toast.success("Destinasi ditambahkan", { description: baru.nama });
    }
    setDialogTerbuka(false);
  }

  function hapus() {
    if (!hapusTarget) {
      return;
    }
    setRows((prev) => prev.filter((r) => r.id !== hapusTarget.id));
    toast.success("Destinasi dihapus", { description: hapusTarget.nama });
    setHapusTarget(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-xs tracking-wide text-muted-foreground tabular-nums">
          {rows.length} destinasi
        </p>
        <Button onClick={bukaTambah}>
          <Plus />
          Tambah Wisata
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
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => bukaUbah(d)}>
                          <Pencil />
                          Ubah
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onSelect={() => setHapusTarget(d)}
                        >
                          <Trash2 />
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
          <Button onClick={bukaTambah}>
            <Plus />
            Tambah Wisata
          </Button>
        </div>
      )}

      {/* Dialog tambah / ubah */}
      <Dialog open={dialogTerbuka} onOpenChange={setDialogTerbuka}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading">
              {sedangUbah ? "Ubah Destinasi" : "Tambah Destinasi"}
            </DialogTitle>
            <DialogDescription>
              Perubahan hanya tersimpan sementara di prototipe ini.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4 py-1">
            <div className="flex flex-col gap-2">
              <Label htmlFor="nama">Nama destinasi</Label>
              <Input
                id="nama"
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                placeholder="mis. Curug Sanghyang Taraje"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="kategori">Kategori</Label>
              <Select
                value={form.kategoriId}
                onValueChange={(v) => setForm({ ...form, kategoriId: v })}
              >
                <SelectTrigger id="kategori" className="w-full">
                  <SelectValue placeholder="Pilih kategori" />
                </SelectTrigger>
                <SelectContent>
                  {kategori.map((k) => (
                    <SelectItem key={k.id} value={k.id}>
                      {k.nama}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="harga">Harga tiket (Rp)</Label>
                <Input
                  id="harga"
                  type="number"
                  min={0}
                  value={form.hargaTiket}
                  onChange={(e) =>
                    setForm({ ...form, hargaTiket: e.target.value })
                  }
                  placeholder="0 = gratis"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="jam">Jam operasional</Label>
                <Input
                  id="jam"
                  value={form.jamOperasional}
                  onChange={(e) =>
                    setForm({ ...form, jamOperasional: e.target.value })
                  }
                  placeholder="08.00–17.00 WIB"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="alamat">Alamat</Label>
              <Input
                id="alamat"
                value={form.alamat}
                onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                placeholder="Kecamatan, Kabupaten Garut"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="deskripsi">Deskripsi</Label>
              <Textarea
                id="deskripsi"
                value={form.deskripsi}
                onChange={(e) =>
                  setForm({ ...form, deskripsi: e.target.value })
                }
                placeholder="Ceritakan daya tarik destinasi ini…"
                rows={3}
              />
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
              Hapus destinasi?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {hapusTarget
                ? `"${hapusTarget.nama}" akan dihapus dari daftar. Pada prototipe ini perubahan tidak permanen.`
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
