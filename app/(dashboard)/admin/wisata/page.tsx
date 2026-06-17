import { AdminWisataManager } from "@/components/admin-wisata-manager";
import { PageHeader } from "@/components/page-header";
import { getDestinasiByAdmin, getKategori } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const metadata = { title: "Wisata Saya" };

export default async function WisataSayaPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/masuk");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("nama")
    .eq("id", user.id)
    .single();

  const [destinasi, kategori] = await Promise.all([
    getDestinasiByAdmin(user.id),
    getKategori(),
  ]);

  const nama = profile?.nama ?? "Admin Wisata";

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Wisata Saya"
        description={`Destinasi yang dikelola oleh ${nama}.`}
      />
      <AdminWisataManager
        awal={destinasi}
        kategori={kategori}
      />
    </div>
  );
}
