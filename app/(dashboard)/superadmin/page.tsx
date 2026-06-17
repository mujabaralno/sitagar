import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BarChart3,
  ConciergeBell,
  MapPinned,
  Tags,
  UserCheck,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { getStatistikSistem } from "@/lib/data";

export const metadata = { title: "Dashboard" };

interface MenuItem {
  href: string;
  icon: LucideIcon;
  title: string;
  deskripsi: string;
}

const MENU: MenuItem[] = [
  {
    href: "/superadmin/wisata",
    icon: MapPinned,
    title: "Kelola Wisata",
    deskripsi: "Lihat, ubah, dan moderasi semua destinasi.",
  },
  {
    href: "/superadmin/kategori",
    icon: Tags,
    title: "Kelola Kategori",
    deskripsi: "Atur kategori wisata: alam, budaya, kuliner.",
  },
  {
    href: "/superadmin/fasilitas",
    icon: ConciergeBell,
    title: "Kelola Fasilitas",
    deskripsi: "Atur daftar fasilitas destinasi.",
  },
  {
    href: "/superadmin/persetujuan",
    icon: UserCheck,
    title: "Persetujuan Admin",
    deskripsi: "Tinjau pendaftaran Admin Wisata baru.",
  },
  {
    href: "/superadmin/pengguna",
    icon: Users,
    title: "Hak Akses Pengguna",
    deskripsi: "Atur peran dan akses tiap pengguna.",
  },
  {
    href: "/superadmin/statistik",
    icon: BarChart3,
    title: "Statistik",
    deskripsi: "Ringkasan kunjungan dan data sistem.",
  },
];

export default async function SuperAdminDashboardPage() {
  const statistik = await getStatistikSistem();

  const ringkasan = [
    { label: "Destinasi", value: statistik.totalDestinasi },
    { label: "Admin Wisata", value: statistik.totalAdminWisata },
    { label: "Kategori", value: statistik.totalKategori },
    { label: "Fasilitas", value: statistik.totalFasilitas },
    { label: "Kunjungan", value: statistik.totalKunjungan },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Dashboard"
        description="Ringkasan dan akses cepat ke seluruh pengelolaan SITAGAR."
      />

      {/* Ringkasan */}
      <div className="grid grid-cols-2 divide-x divide-y divide-border overflow-hidden rounded-xl border border-border sm:grid-cols-5 sm:divide-y-0">
        {ringkasan.map((item) => (
          <div key={item.label} className="flex flex-col gap-1 p-4">
            <span className="font-mono text-[0.65rem] tracking-wide text-muted-foreground uppercase">
              {item.label}
            </span>
            <span className="font-heading text-2xl font-bold tracking-tight tabular-nums">
              {item.value.toLocaleString("id-ID")}
            </span>
          </div>
        ))}
      </div>

      {/* Menu pengelolaan */}
      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-lg font-bold tracking-tight">
          Menu pengelolaan
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MENU.map((item) => {
            const Icon = item.icon;
            const tampilkanBadge =
              item.href === "/superadmin/persetujuan" &&
              statistik.adminPending > 0;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Card className="h-full gap-0 transition-shadow group-hover:shadow-md">
                  <div className="flex flex-col gap-3 px-4">
                    <div className="flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-lg bg-muted text-foreground">
                        <Icon className="size-5" />
                      </span>
                      {tampilkanBadge ? (
                        <Badge variant="secondary">
                          {statistik.adminPending} menunggu
                        </Badge>
                      ) : null}
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="flex items-center gap-1 font-heading font-semibold tracking-tight">
                        {item.title}
                        <ArrowRight className="size-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.deskripsi}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
