import { Suspense } from "react";
import { DashboardShell } from "@/components/dashboard-shell";
import { UserButton } from "@/components/user-button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      userButton={
        <Suspense
          fallback={<div className="h-9 w-9 animate-pulse rounded-full bg-muted" />}
        >
          <UserButton />
        </Suspense>
      }
    >
      {children}
    </DashboardShell>
  );
}
