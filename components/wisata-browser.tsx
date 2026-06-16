"use client";

import { useMemo, useState } from "react";
import { Search, SearchX, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DestinationCard } from "@/components/destination-card";
import { cn } from "@/lib/utils";
import type { DestinasiCard, Kategori } from "@/src/types";

const SEMUA = "semua";

export function WisataBrowser({
  destinasi,
  kategori,
  kategoriAwal,
}: {
  destinasi: DestinasiCard[];
  kategori: Kategori[];
  kategoriAwal: string;
}) {
  const [query, setQuery] = useState("");
  const [kategoriAktif, setKategoriAktif] = useState(kategoriAwal);

  const hasil = useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinasi.filter((d) => {
      const cocokKategori =
        kategoriAktif === SEMUA || d.kategoriId === kategoriAktif;
      const cocokQuery =
        q === "" ||
        d.nama.toLowerCase().includes(q) ||
        d.alamat.toLowerCase().includes(q);
      return cocokKategori && cocokQuery;
    });
  }, [destinasi, query, kategoriAktif]);

  const adaFilter = query.trim() !== "" || kategoriAktif !== SEMUA;

  function aturUlang() {
    setQuery("");
    setKategoriAktif(SEMUA);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Toolbar: pencarian + filter kategori */}
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama destinasi atau lokasi…"
            aria-label="Cari destinasi"
            className="h-11 pl-9 pr-9 text-base"
          />
          {query !== "" ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
              className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant={kategoriAktif === SEMUA ? "default" : "outline"}
            aria-pressed={kategoriAktif === SEMUA}
            onClick={() => setKategoriAktif(SEMUA)}
          >
            Semua
          </Button>
          {kategori.map((kat) => (
            <Button
              key={kat.id}
              type="button"
              size="sm"
              variant={kategoriAktif === kat.id ? "default" : "outline"}
              aria-pressed={kategoriAktif === kat.id}
              onClick={() => setKategoriAktif(kat.id)}
            >
              {kat.nama}
            </Button>
          ))}
        </div>
      </div>

      {/* Jumlah hasil */}
      <p
        className={cn(
          "font-mono text-xs tracking-wide text-muted-foreground",
          "tabular-nums",
        )}
        aria-live="polite"
      >
        {hasil.length} dari {destinasi.length} destinasi
      </p>

      {/* Grid hasil / empty state */}
      {hasil.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((d) => (
            <DestinationCard key={d.id} destinasi={d} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border py-16 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
            <SearchX className="size-6" />
          </span>
          <div className="flex max-w-sm flex-col gap-1.5">
            <h2 className="font-heading text-lg font-semibold tracking-tight">
              Tidak ada destinasi yang cocok
            </h2>
            <p className="text-sm text-muted-foreground">
              Coba kata kunci lain atau atur ulang filter kategori.
            </p>
          </div>
          {adaFilter ? (
            <Button type="button" variant="outline" size="sm" onClick={aturUlang}>
              Atur ulang
            </Button>
          ) : null}
        </div>
      )}
    </div>
  );
}
