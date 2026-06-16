/**
 * Konfigurasi peran & navigasi.
 *
 * Sumber tunggal untuk: metadata tiap peran, menu sidebar per peran (sesuai hak
 * akses di PRD), dan utilitas pemetaan URL → peran.
 *
 * Peran SELALU diturunkan dari URL (lihat `roleFromPathname`), sehingga route
 * adalah satu-satunya sumber kebenaran — tidak ada state ganda yang bisa
 * desinkron. Role switcher cukup melakukan navigasi ke `home` peran tujuan.
 */

import {
  BarChart3,
  ConciergeBell,
  Compass,
  LayoutDashboard,
  type LucideIcon,
  MapPinned,
  PlusCircle,
  ShieldCheck,
  Store,
  Tags,
  UserCheck,
  Users,
} from "lucide-react";

import type { Role } from "@/src/types";

/** Satu tautan menu. */
export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

/** Kelompok menu dengan label bagian (mengkodekan struktur hak akses PRD). */
export interface NavGroup {
  label: string;
  items: NavItem[];
}

/** Metadata lengkap satu peran. */
export interface RoleConfig {
  role: Role;
  label: string;
  /** Deskripsi singkat untuk role switcher. */
  deskripsi: string;
  /** Inisial yang ditampilkan pada avatar peran. */
  inisial: string;
  icon: LucideIcon;
  /** Halaman beranda peran — tujuan saat berpindah peran. */
  home: string;
  /** Grup menu sidebar. Kosong untuk Pengunjung (memakai navbar publik). */
  navGroups: NavGroup[];
}

export const ROLE_CONFIG: Record<Role, RoleConfig> = {
  pengunjung: {
    role: "pengunjung",
    label: "Pengunjung",
    deskripsi: "Jelajahi situs publik",
    inisial: "PG",
    icon: Compass,
    home: "/",
    navGroups: [],
  },
  admin_wisata: {
    role: "admin_wisata",
    label: "Admin Wisata",
    deskripsi: "Kelola destinasi Anda",
    inisial: "AW",
    icon: Store,
    home: "/admin",
    navGroups: [
      {
        label: "Ringkasan",
        items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard }],
      },
      {
        label: "Destinasi Saya",
        items: [
          { label: "Wisata Saya", href: "/admin/wisata", icon: MapPinned },
          { label: "Tambah Wisata", href: "/admin/wisata/tambah", icon: PlusCircle },
        ],
      },
    ],
  },
  super_admin: {
    role: "super_admin",
    label: "Super Admin",
    deskripsi: "Kendali penuh sistem",
    inisial: "SA",
    icon: ShieldCheck,
    home: "/superadmin",
    navGroups: [
      {
        label: "Ringkasan",
        items: [
          { label: "Dashboard", href: "/superadmin", icon: LayoutDashboard },
          { label: "Statistik", href: "/superadmin/statistik", icon: BarChart3 },
        ],
      },
      {
        label: "Data Master",
        items: [
          { label: "Kategori", href: "/superadmin/kategori", icon: Tags },
          { label: "Fasilitas", href: "/superadmin/fasilitas", icon: ConciergeBell },
        ],
      },
      {
        label: "Wisata",
        items: [{ label: "Kelola Wisata", href: "/superadmin/wisata", icon: MapPinned }],
      },
      {
        label: "Pengguna",
        items: [
          { label: "Persetujuan Admin", href: "/superadmin/persetujuan", icon: UserCheck },
          { label: "Hak Akses Pengguna", href: "/superadmin/pengguna", icon: Users },
        ],
      },
    ],
  },
};

/** Urutan peran untuk ditampilkan di role switcher (privilese menaik). */
export const ROLE_ORDER: Role[] = ["pengunjung", "admin_wisata", "super_admin"];

/**
 * ID admin wisata yang disimulasikan sebagai "pengguna saat ini" dalam mode
 * prototipe peran Admin Wisata (karena belum ada autentikasi).
 */
export const DEMO_ADMIN_ID = "usr-admin-papandayan";

/** Menentukan peran aktif berdasarkan path URL. */
export function roleFromPathname(pathname: string): Role {
  if (pathname === "/superadmin" || pathname.startsWith("/superadmin/")) {
    return "super_admin";
  }
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return "admin_wisata";
  }
  return "pengunjung";
}

/**
 * Mengembalikan href yang paling cocok (prefix terpanjang) terhadap pathname,
 * agar hanya satu item menu yang ditandai aktif pada rute bersarang.
 */
export function findActiveHref(pathname: string, hrefs: string[]): string | null {
  let best: string | null = null;
  for (const href of hrefs) {
    const cocok = pathname === href || pathname.startsWith(`${href}/`);
    if (cocok && (best === null || href.length > best.length)) {
      best = href;
    }
  }
  return best;
}
