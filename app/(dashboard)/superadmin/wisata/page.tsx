import { AdminWisataManager } from "@/components/admin-wisata-manager";
import { PageHeader } from "@/components/page-header";
import { getDestinasi, getKategori } from "@/lib/data";

export const metadata = { title: "Kelola Wisata" };

export default async function KelolaWisataPage() {
  const [destinasi, kategori] = await Promise.all([
    getDestinasi(),
    getKategori(),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Kelola Wisata"
        description="Lihat, ubah, hapus, dan moderasi seluruh destinasi dari semua Admin Wisata."
      />
      <AdminWisataManager awal={destinasi} kategori={kategori} />
    </div>
  );
}
