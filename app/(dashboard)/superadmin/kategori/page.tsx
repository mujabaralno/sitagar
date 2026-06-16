import { MasterDataManager } from "@/components/master-data-manager";
import { PageHeader } from "@/components/page-header";
import { getKategoriTerpakai } from "@/lib/data";

export const metadata = { title: "Kelola Kategori" };

export default async function KategoriPage() {
  const kategori = await getKategoriTerpakai();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Kelola Kategori"
        description="Atur kategori wisata: alam, budaya, kuliner, dan lainnya."
      />
      <MasterDataManager awal={kategori} label="Kategori" idPrefix="kat" />
    </div>
  );
}
