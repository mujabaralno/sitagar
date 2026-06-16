import { PlusCircle } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Placeholder } from "@/components/placeholder";

export const metadata = { title: "Tambah Wisata" };

export default function TambahWisataPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Tambah Wisata"
        description="Daftarkan destinasi baru beserta detail, lokasi, dan media."
      />
      <Placeholder
        icon={PlusCircle}
        title="Formulir destinasi baru"
        description="Form tambah destinasi (nama, deskripsi, lokasi, harga, jam, thumbnail, galeri, video) dibangun pada Fase 3."
        fase="Fase 3 · Manajemen Wisata"
      />
    </div>
  );
}
