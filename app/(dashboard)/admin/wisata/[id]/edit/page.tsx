import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, FilePenLine } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { Placeholder } from "@/components/placeholder";
import { getDestinasiByAdmin } from "@/lib/data";
import { DEMO_ADMIN_ID } from "@/lib/navigation";

export async function generateStaticParams() {
  const destinasi = await getDestinasiByAdmin(DEMO_ADMIN_ID);
  return destinasi.map((d) => ({ id: d.id }));
}

export default async function EditWisataPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const destinasi = await getDestinasiByAdmin(DEMO_ADMIN_ID);
  const target = destinasi.find((d) => d.id === id);

  if (!target) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <Button asChild variant="ghost" size="sm" className="w-fit text-muted-foreground">
        <Link href="/admin/wisata">
          <ArrowLeft />
          Kembali ke Wisata Saya
        </Link>
      </Button>
      <PageHeader title={`Edit: ${target.nama}`} description={target.alamat} />
      <Placeholder
        icon={FilePenLine}
        title="Formulir edit destinasi"
        description="Ubah detail destinasi, thumbnail, kelola galeri foto, dan video dibangun pada Fase 3 — Manajemen Wisata."
        fase="Fase 3 · Manajemen Wisata"
      />
    </div>
  );
}
