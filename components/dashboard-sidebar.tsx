"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Wordmark } from "@/components/wordmark";
import { useRole } from "@/hooks/use-role";
import { findActiveHref, ROLE_CONFIG } from "@/lib/navigation";

export function DashboardSidebar() {
  const pathname = usePathname();
  const { role } = useRole();
  const cfg = ROLE_CONFIG[role];
  const RoleIcon = cfg.icon;

  const semuaHref = cfg.navGroups.flatMap((grup) =>
    grup.items.map((item) => item.href),
  );
  const aktif = findActiveHref(pathname, semuaHref);

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <Wordmark showSubtitle={false} />
      </SidebarHeader>

      <SidebarContent>
        {cfg.navGroups.map((grup) => (
          <SidebarGroup key={grup.label}>
            <SidebarGroupLabel>{grup.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {grup.items.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={item.href === aktif}
                        tooltip={item.label}
                      >
                        <Link href={item.href}>
                          <ItemIcon />
                          <span>{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-accent text-sidebar-accent-foreground">
            <RoleIcon className="size-4" />
          </span>
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-sm font-medium">{cfg.label}</span>
            <span className="truncate text-xs text-muted-foreground">
              {cfg.deskripsi}
            </span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
