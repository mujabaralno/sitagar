"use client";

import { usePathname, useRouter } from "next/navigation";

import { ROLE_CONFIG, roleFromPathname } from "@/lib/navigation";
import type { Role } from "@/src/types";

/**
 * Hook peran untuk prototipe (tanpa autentikasi).
 *
 * Peran diturunkan langsung dari URL, jadi tidak ada state yang perlu
 * disinkronkan. `switchRole` cukup bernavigasi ke beranda peran tujuan.
 */
export function useRole(): { role: Role; switchRole: (role: Role) => void } {
  const pathname = usePathname();
  const router = useRouter();

  const role = roleFromPathname(pathname);
  const switchRole = (tujuan: Role): void => {
    router.push(ROLE_CONFIG[tujuan].home);
  };

  return { role, switchRole };
}
