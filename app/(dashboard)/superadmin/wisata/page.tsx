import { MapPinned } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Placeholder } from "@/components/placeholder";

export const metadata = { title: "Kelola Wisata" };

export default function KelolaWisataPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Kelola Wisata"
        description="Lihat, ubah, hapus, dan moderasi seluruh destinasi dari semua Admin Wisata."
      />
      <Placeholder
        icon={MapPinned}
        title="Tabel seluruh destinasi"
        description="Tabel destinasi lintas pengelola beserta aksi moderasi dibangun pada Fase 3."
        fase="Fase 3 · Manajemen Wisata"
      />
    </div>
  );
}
