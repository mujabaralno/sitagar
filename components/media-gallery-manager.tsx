"use client";

import { useState, useTransition, useRef } from "react";
import Image from "next/image";
import { ImageUp, Loader2, Trash2, Video as VideoIcon } from "lucide-react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { addPhoto, deletePhoto, addVideo, deleteVideo } from "@/app/actions/media";
import { photoSchema, videoSchema, type PhotoInput, type VideoInput } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import type { Foto, Video } from "@/src/types";

export function PhotoGallery({
  destinationId,
  photos,
}: {
  destinationId: string;
  photos: Foto[];
}) {
  const [isPending, startTransition] = useTransition();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<PhotoInput>({
    resolver: zodResolver(photoSchema),
    defaultValues: {
      destinationId,
      url: "",
      caption: "",
    },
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
        toast.error("Gagal mengunggah foto", { description: result.error ?? "Terjadi kesalahan." });
        return;
      }

      if (result.url) {
        form.setValue("url", result.url as string, { shouldValidate: true });
        toast.success("Foto berhasil diunggah, silakan isi caption lalu simpan.");
      }
    } catch {
      toast.error("Gagal mengunggah foto", { description: "Periksa koneksi internet Anda." });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function onSubmit(data: PhotoInput) {
    startTransition(async () => {
      const res = await addPhoto(data);
      if (res.error) {
        toast.error("Gagal menambahkan foto", { description: res.error });
      } else {
        toast.success("Foto ditambahkan");
        form.reset({ destinationId, url: "", caption: "" });
      }
    });
  }

  function hapus(id: string) {
    startTransition(async () => {
      const res = await deletePhoto(id);
      if (res.error) {
        toast.error("Gagal menghapus foto", { description: res.error });
      } else {
        toast.success("Foto dihapus");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border p-4">
        <h3 className="font-heading text-lg font-semibold mb-4">Tambah Foto Baru</h3>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Foto</FormLabel>
                  <div className="flex items-center gap-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleUpload}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      disabled={isUploading}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {isUploading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <ImageUp className="mr-2 h-4 w-4" />
                      )}
                      {isUploading ? "Mengunggah…" : "Pilih foto"}
                    </Button>
                    {field.value && (
                      <Image
                        src={field.value}
                        alt="Preview upload"
                        width={64}
                        height={48}
                        className="h-12 w-16 rounded-md border border-border object-cover"
                      />
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="caption"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Caption / Deskripsi Singkat</FormLabel>
                  <FormControl>
                    <Input placeholder="Pemandangan dari puncak..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" disabled={isPending || isUploading || !form.watch("url")}>
              {isPending ? "Menyimpan…" : "Simpan Foto"}
            </Button>
          </form>
        </Form>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {photos.length === 0 ? (
          <p className="col-span-full text-sm text-muted-foreground text-center py-8">
            Belum ada foto. Tambahkan foto di atas.
          </p>
        ) : (
          photos.map((p) => (
            <div key={p.id} className="group relative overflow-hidden rounded-xl border border-border bg-muted">
              <Image
                src={p.url}
                alt={p.caption}
                width={300}
                height={200}
                className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-black/60 p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="truncate text-xs text-white">{p.caption}</p>
                <Button
                  variant="destructive"
                  size="sm"
                  className="mt-2 w-full h-7 text-xs"
                  onClick={() => hapus(p.id)}
                  disabled={isPending}
                >
                  <Trash2 className="mr-2 h-3 w-3" />
                  Hapus
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function VideoGallery({
  destinationId,
  videos,
}: {
  destinationId: string;
  videos: Video[];
}) {
  const [isPending, startTransition] = useTransition();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<VideoInput>({
    resolver: zodResolver(videoSchema),
    defaultValues: {
      destinationId,
      url: "",
      judul: "",
    },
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
        toast.error("Gagal mengunggah video", { description: result.error ?? "Terjadi kesalahan." });
        return;
      }

      if (result.url) {
        form.setValue("url", result.url as string, { shouldValidate: true });
        toast.success("Video berhasil diunggah, silakan isi judul lalu simpan.");
      }
    } catch {
      toast.error("Gagal mengunggah video", { description: "Periksa koneksi internet Anda." });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function onSubmit(data: VideoInput) {
    startTransition(async () => {
      const res = await addVideo(data);
      if (res.error) {
        toast.error("Gagal menambahkan video", { description: res.error });
      } else {
        toast.success("Video ditambahkan");
        form.reset({ destinationId, url: "", judul: "" });
      }
    });
  }

  function hapus(id: string) {
    startTransition(async () => {
      const res = await deleteVideo(id);
      if (res.error) {
        toast.error("Gagal menghapus video", { description: res.error });
      } else {
        toast.success("Video dihapus");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border p-4">
        <h3 className="font-heading text-lg font-semibold mb-4">Tambah Video Baru</h3>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Video (Unggah / Tautan Langsung)</FormLabel>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <FormControl>
                      <Input placeholder="URL video..." {...field} />
                    </FormControl>
                    <span className="text-sm text-muted-foreground self-center">ATAU</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/mp4,video/webm"
                      onChange={handleUpload}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shrink-0"
                      disabled={isUploading}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {isUploading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <VideoIcon className="mr-2 h-4 w-4" />
                      )}
                      {isUploading ? "Mengunggah…" : "Unggah Video"}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="judul"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Judul Video</FormLabel>
                  <FormControl>
                    <Input placeholder="Review Curug..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" disabled={isPending || isUploading || !form.watch("url")}>
              {isPending ? "Menyimpan…" : "Simpan Video"}
            </Button>
          </form>
        </Form>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {videos.length === 0 ? (
          <p className="col-span-full text-sm text-muted-foreground text-center py-8">
            Belum ada video. Tambahkan video di atas.
          </p>
        ) : (
          videos.map((v) => (
            <div key={v.id} className="flex flex-col gap-2 rounded-xl border border-border p-3">
              <video
                src={v.url}
                controls
                className="aspect-video w-full rounded-md bg-black object-cover"
              />
              <p className="font-medium text-sm truncate">{v.judul}</p>
              <Button
                variant="destructive"
                size="sm"
                className="w-full"
                onClick={() => hapus(v.id)}
                disabled={isPending}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Hapus
              </Button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
