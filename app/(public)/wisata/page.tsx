import { PageHeader } from "@/components/page-header";
import { WisataBrowser } from "@/components/wisata-browser";
import { getDestinasi, getKategori } from "@/lib/data";

export const metadata = {
  title: "Daftar Wisata",
};

export default async function DaftarWisataPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string | string[] }>;
}) {
  const [{ kategori: kategoriParam }, destinasi, kategori] = await Promise.all([
    searchParams,
    getDestinasi(),
    getKategori(),
  ]);

  const diminta = Array.isArray(kategoriParam) ? kategoriParam[0] : kategoriParam;
  const kategoriAwal =
    diminta && kategori.some((k) => k.id === diminta) ? diminta : "semua";

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6">
      <PageHeader
        title="Daftar Wisata"
        description="Temukan destinasi wisata di Kabupaten Garut — alam, budaya, kuliner, dan bahari."
      />
      <WisataBrowser
        destinasi={destinasi}
        kategori={kategori}
        kategoriAwal={kategoriAwal}
      />
    </section>
  );
}
