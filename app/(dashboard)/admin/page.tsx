import Link from "next/link";
import { CheckCircle2, MapPinned, PlusCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { DEMO_ADMIN_ID } from "@/lib/navigation";
import { getDestinasiByAdmin, getProfileById } from "@/lib/data";

export const metadata = { title: "Dashboard" };

export default async function AdminDashboardPage() {
  const [admin, destinasi] = await Promise.all([
    getProfileById(DEMO_ADMIN_ID),
    getDestinasiByAdmin(DEMO_ADMIN_ID),
  ]);

  const nama = admin?.nama ?? "Admin Wisata";

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Halo, ${nama}`}
        description="Kelola destinasi wisata yang Anda daftarkan."
      >
        <Button asChild>
          <Link href="/admin/wisata/tambah">
            <PlusCircle />
            Tambah Wisata
          </Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Destinasi Saya
            </CardTitle>
            <span className="flex size-8 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <MapPinned className="size-4" />
            </span>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-3xl font-bold tracking-tight tabular-nums">
              {destinasi.length}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Status Akun
            </CardTitle>
            <span className="flex size-8 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <CheckCircle2 className="size-4" />
            </span>
          </CardHeader>
          <CardContent>
            <Badge variant="secondary">Disetujui</Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
