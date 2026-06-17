import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DestinationCard } from "@/components/destination-card";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animated-section";
import { getDestinasi, getKategori } from "@/lib/data";
import { getIcon } from "@/lib/icon-map";

export default async function BerandaPage() {
  const [destinasi, kategori] = await Promise.all([
    getDestinasi(),
    getKategori(),
  ]);

  const jumlahPerKategori = new Map<string, number>();
  for (const d of destinasi) {
    jumlahPerKategori.set(
      d.kategoriId,
      (jumlahPerKategori.get(d.kategoriId) ?? 0) + 1,
    );
  }

  const unggulan = destinasi.slice(0, 6);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      {/* Hero */}
      <section className="py-16 sm:py-24">
        <FadeIn className="flex max-w-3xl flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 font-mono text-xs tracking-wide text-muted-foreground">
            <MapPinned className="size-3.5" />
            KABUPATEN GARUT · JAWA BARAT
          </span>

          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
            Satu pintu menuju seluruh wisata Garut.
          </h1>

          <p className="max-w-xl text-lg text-muted-foreground text-pretty">
            Telusuri destinasi alam, budaya, kuliner, dan bahari — lengkap dengan
            lokasi, fasilitas, harga tiket, dan jam operasional.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/wisata">
                Jelajahi Destinasi
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/masuk">Saya Pengelola Wisata</Link>
            </Button>
          </div>
        </FadeIn>
      </section>

      {/* Kategori */}
      <FadeIn delay={0.2} className="border-t border-border py-10 sm:py-14">
        <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
          Telusuri berdasarkan kategori
        </h2>

        <StaggerContainer className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {kategori.map((kat) => {
            const Icon = getIcon(kat.ikon);
            const jumlah = jumlahPerKategori.get(kat.id) ?? 0;
            return (
              <StaggerItem key={kat.id} className="h-full">
                <Link
                  href={`/wisata?kategori=${kat.id}`}
                  className="flex h-full flex-col gap-3 rounded-xl border border-border p-4 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-heading font-semibold tracking-tight">
                      {kat.nama}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {jumlah} destinasi
                    </span>
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </FadeIn>

      {/* Wisata Unggulan */}
      <FadeIn delay={0.4} className="border-t border-border py-10 sm:py-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
            Wisata unggulan
          </h2>
          <Button asChild variant="ghost" size="sm" className="shrink-0">
            <Link href="/wisata">
              Lihat semua
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <StaggerContainer className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {unggulan.map((d) => (
            <StaggerItem key={d.id}>
              <DestinationCard destinasi={d} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </FadeIn>
    </div>
  );
}
