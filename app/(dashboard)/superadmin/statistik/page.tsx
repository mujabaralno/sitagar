import type { LucideIcon } from "lucide-react";
import { Eye, MapPinned, Tags, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KunjunganChart } from "@/components/kunjungan-chart";
import { PageHeader } from "@/components/page-header";
import { getDestinasiTerpopuler, getStatistikSistem } from "@/lib/data";

export const metadata = { title: "Statistik" };

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {label}
        </CardTitle>
        <span className="flex size-8 items-center justify-center rounded-md bg-muted text-muted-foreground">
          <Icon className="size-4" />
        </span>
      </CardHeader>
      <CardContent>
        <p className="font-heading text-3xl font-bold tracking-tight tabular-nums">
          {value.toLocaleString("id-ID")}
        </p>
      </CardContent>
    </Card>
  );
}

export default async function StatistikPage() {
  const [statistik, terpopuler] = await Promise.all([
    getStatistikSistem(),
    getDestinasiTerpopuler(8),
  ]);

  const dataGrafik = terpopuler.map((item) => ({
    nama: item.destinasi.nama,
    kunjungan: item.jumlahView,
  }));

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Statistik Sistem"
        description="Ringkasan data wisata, pengguna, dan kunjungan SITAGAR."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={MapPinned} label="Wisata" value={statistik.totalDestinasi} />
        <StatCard icon={Users} label="Admin" value={statistik.totalAdminWisata} />
        <StatCard icon={Tags} label="Kategori" value={statistik.totalKategori} />
        <StatCard icon={Eye} label="Kunjungan" value={statistik.totalKunjungan} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-lg">
            Kunjungan per destinasi
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Delapan destinasi dengan kunjungan terbanyak.
          </p>
        </CardHeader>
        <CardContent>
          <KunjunganChart data={dataGrafik} />
        </CardContent>
      </Card>
    </div>
  );
}
