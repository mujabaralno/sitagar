import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatRupiah } from "@/lib/format";
import type { DestinasiCard } from "@/src/types";

/**
 * Kartu destinasi reusable (Beranda & Daftar Wisata).
 * Signature: "spec line" monospace — harga (kiri) dan jam operasional (kanan)
 * dipisah garis, menyajikan fakta destinasi secara konsisten.
 */
export function DestinationCard({ destinasi }: { destinasi: DestinasiCard }) {
  return (
    <Link
      href={`/wisata/${destinasi.id}`}
      className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="h-full gap-0 py-0 transition-shadow group-hover:shadow-md">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          <Image
            src={destinasi.thumbnailUrl}
            alt={destinasi.nama}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="secondary">{destinasi.kategori.nama}</Badge>
            <span className="font-mono text-xs font-medium tabular-nums">
              {formatRupiah(destinasi.hargaTiket)}
            </span>
          </div>

          <h3 className="font-heading text-base font-semibold tracking-tight">
            {destinasi.nama}
          </h3>

          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-3.5 shrink-0" />
            <span className="line-clamp-1">{destinasi.alamat}</span>
          </p>

          <p className="mt-1 flex items-center gap-1.5 border-t border-border pt-2 font-mono text-xs text-muted-foreground">
            <Clock className="size-3.5 shrink-0" />
            {destinasi.jamOperasional}
          </p>
        </div>
      </Card>
    </Link>
  );
}
