import { Metadata } from "next";
import { getKategori, getFasilitas } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { DestinationForm } from "@/components/destination-form";

export const metadata: Metadata = {
  title: "Tambah Wisata | Admin SITAGAR",
};

export default async function TambahWisataPage() {
  const [kategori, fasilitas] = await Promise.all([
    getKategori(),
    getFasilitas(),
  ]);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Tambah Destinasi Baru"
        description="Lengkapi informasi dasar destinasi Anda. Setelah disimpan, Anda dapat mengunggah galeri foto dan video."
      />
      <div className="rounded-xl border border-border bg-card p-6">
        <DestinationForm kategori={kategori} fasilitas={fasilitas} />
      </div>
    </div>
  );
}
