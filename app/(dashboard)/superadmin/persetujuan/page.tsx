import { PersetujuanManager } from "@/components/persetujuan-manager";
import { PageHeader } from "@/components/page-header";
import { getAdminWisata } from "@/lib/data";

export const metadata = { title: "Persetujuan Admin" };

export default async function PersetujuanPage() {
  const pendaftar = await getAdminWisata();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Persetujuan Admin Wisata"
        description="Tinjau dan setujui atau tolak pendaftaran Admin Wisata."
      />
      <PersetujuanManager awal={pendaftar} />
    </div>
  );
}
