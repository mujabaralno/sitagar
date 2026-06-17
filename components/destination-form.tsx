"use client";

import { useState, useTransition, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImageUp, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { addDestinasi, updateDestinasi } from "@/app/actions/destinasi";
import { destinasiSchema, type DestinasiInput } from "@/lib/schema";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MultiSelect } from "@/components/ui/multi-select";
import type { DestinasiCard, Kategori, Fasilitas, DestinasiDetail } from "@/src/types";

const FORM_KOSONG: DestinasiInput = {
  nama: "",
  kategoriId: "",
  hargaTiket: 0,
  jamOperasional: "08.00–17.00 WIB",
  alamat: "",
  deskripsi: "",
  thumbnailUrl: "",
  lat: -7.2278,
  lng: 107.9087,
  fasilitasIds: [],
};

function dariBaris(d: DestinasiCard): DestinasiInput {
  return {
    nama: d.nama,
    kategoriId: d.kategoriId,
    hargaTiket: d.hargaTiket,
    jamOperasional: d.jamOperasional,
    alamat: d.alamat,
    deskripsi: d.deskripsi,
    thumbnailUrl: d.thumbnailUrl,
    lat: d.lat,
    lng: d.lng,
    fasilitasIds: "fasilitas" in d ? (d as DestinasiDetail).fasilitas.map((f) => f.id) : [],
  };
}

export function DestinationForm({
  destinasi,
  kategori,
  fasilitas,
}: {
  destinasi?: DestinasiCard | DestinasiDetail;
  kategori: Kategori[];
  fasilitas: Fasilitas[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm({
    resolver: zodResolver(destinasiSchema),
    defaultValues: destinasi ? dariBaris(destinasi) : FORM_KOSONG,
  });

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const result = (await res.json()) as { url?: string; error?: string };

      if (!res.ok || result.error) {
        toast.error("Gagal mengunggah gambar", { description: result.error ?? "Terjadi kesalahan." });
        return;
      }

      if (result.url) {
        form.setValue("thumbnailUrl", result.url as string, { shouldValidate: true });
        toast.success("Gambar berhasil diunggah");
      }
    } catch {
      toast.error("Gagal mengunggah gambar", { description: "Periksa koneksi internet Anda." });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function onSubmit(data: DestinasiInput) {
    startTransition(async () => {
      if (destinasi) {
        const res = await updateDestinasi(destinasi.id, data);
        if (res.error) {
          toast.error("Gagal menyimpan", { description: res.error });
        } else {
          toast.success("Perubahan disimpan", { description: data.nama });
          // Redirect ke halaman detail atau daftar jika perlu
          router.push("/admin/wisata");
        }
      } else {
        const res = await addDestinasi(data);
        if (res.error) {
          toast.error("Gagal menambahkan", { description: res.error });
        } else if (res.id) {
          toast.success("Destinasi ditambahkan", { description: data.nama });
          // Arahkan ke form edit agar pengguna dapat menambahkan foto/video
          router.push(`/admin/wisata/${res.id}/edit`);
        }
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Kolom Kiri */}
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="nama"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama destinasi</FormLabel>
                  <FormControl>
                    <Input placeholder="mis. Curug Sanghyang Taraje" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="kategoriId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kategori</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Pilih kategori" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {kategori.map((k) => (
                        <SelectItem key={k.id} value={k.id}>
                          {k.nama}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="hargaTiket"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Harga tiket (Rp)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        placeholder="0 = gratis"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value) || 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="jamOperasional"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Jam operasional</FormLabel>
                    <FormControl>
                      <Input placeholder="08.00–17.00 WIB" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="thumbnailUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Thumbnail Utama</FormLabel>
                  <div className="flex items-center gap-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleUpload}
                      className="hidden"
                      id="thumbnail-upload"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={isUploading}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {isUploading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <ImageUp className="mr-2 h-4 w-4" />
                      )}
                      {isUploading ? "Mengunggah…" : "Pilih gambar"}
                    </Button>
                    {field.value && (
                      <Image
                        src={field.value}
                        alt="Preview thumbnail"
                        width={64}
                        height={48}
                        className="h-12 w-16 rounded-md border border-border object-cover"
                      />
                    )}
                  </div>
                  {field.value && (
                    <p className="truncate text-xs text-muted-foreground">
                      {field.value}
                    </p>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Kolom Kanan */}
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="alamat"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alamat</FormLabel>
                  <FormControl>
                    <Input placeholder="Kecamatan, Kabupaten Garut" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="lat"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Latitude</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="any"
                        placeholder="-7.2278"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value) || 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lng"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Longitude</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="any"
                        placeholder="107.9087"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value) || 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="deskripsi"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Deskripsi</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Ceritakan daya tarik destinasi ini…"
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="fasilitasIds"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fasilitas Destinasi</FormLabel>
                  <FormControl>
                    <MultiSelect
                      options={fasilitas.map((f) => ({ label: f.nama, value: f.id }))}
                      selected={field.value || []}
                      onChange={field.onChange}
                      placeholder="Pilih fasilitas..."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/admin/wisata")}
            disabled={isPending || isUploading}
          >
            Batal
          </Button>
          <Button type="submit" disabled={isPending || isUploading}>
            {isPending
              ? "Menyimpan…"
              : destinasi
                ? "Simpan Perubahan"
                : "Simpan & Lanjut ke Galeri"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
