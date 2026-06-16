import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { Placeholder } from "@/components/placeholder";
import { getDestinasi, getDestinasiById } from "@/lib/data";

export async function generateStaticParams() {
  const destinasi = await getDestinasi();
  return destinasi.map((d) => ({ id: d.id }));
}

export default async function ModerasiWisataPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const destinasi = await getDestinasiById(id);

  if (!destinasi) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <Button asChild variant="ghost" size="sm" className="w-fit text-muted-foreground">
        <Link href="/superadmin/wisata">
          <ArrowLeft />
          Kembali ke Kelola Wisata
        </Link>
      </Button>
      <PageHeader
        title={destinasi.nama}
        description={`Dikelola oleh ${destinasi.admin.nama} · ${destinasi.alamat}`}
      />
      <Placeholder
        icon={ShieldCheck}
        title="Detail & moderasi destinasi"
        description="Tinjauan lengkap destinasi beserta aksi moderasi (sembunyikan, hapus) dibangun pada Fase 3 — Manajemen Wisata."
        fase="Fase 3 · Manajemen Wisata"
      />
    </div>
  );
}
