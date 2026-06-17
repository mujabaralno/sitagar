import Link from "next/link";
import { CheckCircle2, MapPinned, PlusCircle } from "lucide-react";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { getDestinasiByAdmin } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Dashboard" };

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/masuk");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("nama, status_pendaftaran")
    .eq("id", user.id)
    .single();

  const destinasi = await getDestinasiByAdmin(user.id);
  const nama = profile?.nama ?? "Admin Wisata";

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Halo, ${nama}`}
        description="Kelola destinasi wisata yang Anda daftarkan."
      >
        <Button asChild>
          <Link href="/admin/wisata">
            <MapPinned className="mr-2 h-4 w-4" />
            Kelola Wisata Saya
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
            <Badge variant={profile?.status_pendaftaran === "approved" ? "default" : "secondary"}>
              {profile?.status_pendaftaran === "approved" ? "Disetujui" : "Menunggu"}
            </Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
