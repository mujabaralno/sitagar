import { PenggunaManager } from "@/components/pengguna-manager";
import { PageHeader } from "@/components/page-header";
import { getProfiles } from "@/lib/data";

export const metadata = { title: "Hak Akses Pengguna" };

export default async function PenggunaPage() {
  const pengguna = await getProfiles();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Hak Akses Pengguna"
        description="Atur peran setiap pengguna terdaftar di SITAGAR."
      />
      <PenggunaManager awal={pengguna} />
    </div>
  );
}
