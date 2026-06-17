import { Suspense } from "react";
import { PublicFooter } from "@/components/public-footer";
import { PublicNavbar } from "@/components/public-navbar";
import { UserButton } from "@/components/user-button";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-svh flex-col">
      <PublicNavbar
        userButton={
          <Suspense
            fallback={<div className="h-9 w-9 animate-pulse rounded-full bg-muted" />}
          >
            <UserButton />
          </Suspense>
        }
      />
      <div className="flex-1">{children}</div>
      <PublicFooter />
    </div>
  );
}
