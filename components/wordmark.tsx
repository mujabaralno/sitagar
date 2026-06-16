import Link from "next/link";
import { Mountain } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Lockup logo SITAGAR. Ikon gunung mengacu pada lanskap Garut (Papandayan,
 * Talaga Bodas). Dipakai di navbar publik dan header sidebar.
 */
export function Wordmark({
  href = "/",
  className,
  showSubtitle = true,
}: {
  href?: string;
  className?: string;
  showSubtitle?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Mountain className="size-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-lg font-extrabold tracking-tight">
          SITAGAR
        </span>
        {showSubtitle ? (
          <span className="text-[0.7rem] font-medium text-muted-foreground">
            Pariwisata Garut
          </span>
        ) : null}
      </span>
    </Link>
  );
}
