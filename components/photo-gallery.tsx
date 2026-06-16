"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Foto } from "@/src/types";

/** Galeri foto dengan lightbox (Dialog shadcn). */
export function PhotoGallery({ fotos }: { fotos: Foto[] }) {
  const [aktif, setAktif] = useState<Foto | null>(null);

  if (fotos.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Belum ada foto untuk destinasi ini.
      </p>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {fotos.map((foto) => (
          <button
            key={foto.id}
            type="button"
            onClick={() => setAktif(foto)}
            aria-label={`Lihat foto: ${foto.caption}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Image
              src={foto.url}
              alt={foto.caption}
              fill
              sizes="(max-width: 640px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <Dialog
        open={aktif !== null}
        onOpenChange={(terbuka) => {
          if (!terbuka) {
            setAktif(null);
          }
        }}
      >
        <DialogContent className="overflow-hidden p-0 sm:max-w-3xl">
          <DialogTitle className="sr-only">
            {aktif?.caption ?? "Foto destinasi"}
          </DialogTitle>
          {aktif ? (
            <figure className="flex flex-col">
              <div className="relative aspect-[3/2] w-full bg-muted">
                <Image
                  src={aktif.url}
                  alt={aktif.caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                {aktif.caption}
              </figcaption>
            </figure>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
