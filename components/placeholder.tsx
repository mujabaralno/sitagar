import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/**
 * Kartu kosong untuk halaman yang belum dibangun di tahap shell ini.
 * Memberi tahu fitur apa yang akan mengisi halaman dan di fase mana.
 */
export function Placeholder({
  icon: Icon,
  title,
  description,
  fase,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  fase?: string;
}) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
        <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          <Icon className="size-6" />
        </span>
        <div className="flex max-w-md flex-col gap-1.5">
          <h2 className="font-heading text-lg font-semibold tracking-tight">
            {title}
          </h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {fase ? <Badge variant="secondary">{fase}</Badge> : null}
      </CardContent>
    </Card>
  );
}
