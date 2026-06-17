"use client";

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { useRole } from "@/hooks/use-role";
import { ROLE_CONFIG } from "@/lib/navigation";
import ToggleMode from "./toggle-mode";

export function DashboardShell({ children, userButton }: { children: React.ReactNode; userButton?: React.ReactNode }) {
  const { role } = useRole();
  const cfg = ROLE_CONFIG[role];

  return (
    <TooltipProvider delayDuration={0}>
      <SidebarProvider>
        <DashboardSidebar />
        <SidebarInset>
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:px-6">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-5" />
            <span className="font-heading text-sm font-semibold tracking-tight">
              {cfg.label}
            </span>
            <div className="ml-auto flex gap-5">
              <ToggleMode />
              {userButton}
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
