import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  MapPin,
  Ticket,
  UserRound,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PhotoGallery } from "@/components/photo-gallery";
import { getDestinasi, getDestinasiById } from "@/lib/data";
import { formatRupiah } from "@/lib/format";
import { getIcon } from "@/lib/icon-map";

export async function generateStaticParams() {
  const destinasi = await getDestinasi();
  return destinasi.map((d) => ({ id: d.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const destinasi = await getDestinasiById(id);
  return { title: destinasi?.nama ?? "Detail Wisata" };
}

export default async function DetailWisataPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const destinasi = await getDestinasiById(id);

  if (!destinasi) {
    notFound();
  }

  // Embed peta OpenStreetMap (tanpa API key) sebagai placeholder lokasi.
  const d = 0.012;
  const { lat, lng } = destinasi;
  const bbox = `${lng - d}%2C${lat - d}%2C${lng + d}%2C${lat + d}`;
  const petaSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
  const petaTautan = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`;

  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="mb-6 w-fit text-muted-foreground"
      >
        <Link href="/wisata">
          <ArrowLeft />
          Kembali ke daftar
        </Link>
      </Button>

      {/* Hero */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-muted sm:aspect-[21/9]">
        <Image
          src={destinasi.thumbnailUrl}
          alt={destinasi.nama}
          fill
          priority
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-cover"
        />
      </div>

      <header className="mt-6 flex flex-col gap-3">
        <Badge variant="secondary" className="w-fit">
          {destinasi.kategori.nama}
        </Badge>
        <h1 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
          {destinasi.nama}
        </h1>
        <p className="flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="size-4 shrink-0" />
          {destinasi.alamat}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Konten utama */}
        <div className="flex flex-col gap-10 lg:col-span-2">
          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-bold tracking-tight">
              Tentang
            </h2>
            <p className="leading-relaxed text-foreground/90">
              {destinasi.deskripsi}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-bold tracking-tight">
              Fasilitas
            </h2>
            {destinasi.fasilitas.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {destinasi.fasilitas.map((fasilitas) => {
                  const Icon = getIcon(fasilitas.ikon);
                  return (
                    <li
                      key={fasilitas.id}
                      className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm"
                    >
                      <Icon className="size-4 shrink-0 text-muted-foreground" />
                      {fasilitas.nama}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                Informasi fasilitas belum tersedia.
              </p>
            )}
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-xl font-bold tracking-tight">
              Galeri
            </h2>
            <PhotoGallery fotos={destinasi.fotos} />
          </section>

          {destinasi.videos.length > 0 ? (
            <section className="flex flex-col gap-3">
              <h2 className="font-heading text-xl font-bold tracking-tight">
                Video
              </h2>
              <div className="flex flex-col gap-5">
                {destinasi.videos.map((video) => (
                  <figure key={video.id} className="flex flex-col gap-2">
                    <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted">
                      <iframe
                        src={video.url}
                        title={video.judul}
                        loading="lazy"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                      />
                    </div>
                    <figcaption className="text-sm text-muted-foreground">
                      {video.judul}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}

          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-heading text-xl font-bold tracking-tight">
                Lokasi
              </h2>
              <Button asChild variant="ghost" size="sm" className="shrink-0">
                <a href={petaTautan} target="_blank" rel="noopener noreferrer">
                  Buka di peta
                  <ExternalLink />
                </a>
              </Button>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted">
              <iframe
                src={petaSrc}
                title={`Peta lokasi ${destinasi.nama}`}
                loading="lazy"
                className="h-full w-full"
              />
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              Peta placeholder · OpenStreetMap · {lat.toFixed(4)}, {lng.toFixed(4)}
            </p>
          </section>
        </div>

        {/* Sidebar info */}
        <aside className="lg:col-span-1">
          <Card className="lg:sticky lg:top-20">
            <CardContent className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="flex items-center gap-1.5 font-mono text-xs tracking-wide text-muted-foreground">
                  <Ticket className="size-3.5" />
                  HARGA TIKET
                </span>
                <span className="font-heading text-2xl font-bold tracking-tight tabular-nums">
                  {formatRupiah(destinasi.hargaTiket)}
                </span>
              </div>

              <dl className="flex flex-col gap-3 border-t border-border pt-4 text-sm">
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <div className="flex flex-col">
                    <dt className="text-muted-foreground">Jam operasional</dt>
                    <dd className="font-medium">{destinasi.jamOperasional}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <div className="flex flex-col">
                    <dt className="text-muted-foreground">Alamat</dt>
                    <dd className="font-medium">{destinasi.alamat}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <UserRound className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <div className="flex flex-col">
                    <dt className="text-muted-foreground">Dikelola oleh</dt>
                    <dd className="font-medium">{destinasi.admin.nama}</dd>
                  </div>
                </div>
              </dl>
            </CardContent>
          </Card>
        </aside>
      </div>
    </article>
  );
}
