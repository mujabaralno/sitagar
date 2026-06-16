import { AdminWisataManager } from "@/components/admin-wisata-manager";
import { PageHeader } from "@/components/page-header";
import { getDestinasiByAdmin, getKategori, getProfileById } from "@/lib/data";
import { DEMO_ADMIN_ID } from "@/lib/navigation";

export const metadata = { title: "Wisata Saya" };

export default async function WisataSayaPage() {
  const [admin, destinasi, kategori] = await Promise.all([
    getProfileById(DEMO_ADMIN_ID),
    getDestinasiByAdmin(DEMO_ADMIN_ID),
    getKategori(),
  ]);

  const nama = admin?.nama ?? "Admin Wisata";

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Wisata Saya"
        description={`Destinasi yang dikelola oleh ${nama}.`}
      />
      <AdminWisataManager
        awal={destinasi}
        kategori={kategori}
        adminId={DEMO_ADMIN_ID}
      />
    </div>
  );
}
