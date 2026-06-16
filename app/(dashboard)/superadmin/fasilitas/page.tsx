import { MasterDataManager } from "@/components/master-data-manager";
import { PageHeader } from "@/components/page-header";
import { getFasilitasTerpakai } from "@/lib/data";

export const metadata = { title: "Kelola Fasilitas" };

export default async function FasilitasPage() {
  const fasilitas = await getFasilitasTerpakai();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Kelola Fasilitas"
        description="Atur daftar fasilitas destinasi: toilet, parkir, mushola, dan lainnya."
      />
      <MasterDataManager awal={fasilitas} label="Fasilitas" idPrefix="fas" />
    </div>
  );
}
