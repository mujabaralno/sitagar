/**
 * Registry ikon: pemeta nama (string dari data kategori/fasilitas) → komponen
 * Lucide. Sumber tunggal untuk `getIcon` (resolusi) dan `ICON_OPTIONS` (picker
 * di form), sehingga keduanya selalu sinkron. Nama tak dikenal jatuh ke
 * fallback `MapPin`.
 */
import {
  BedDouble,
  Bike,
  Camera,
  Coffee,
  Fish,
  Footprints,
  Home,
  Landmark,
  type LucideIcon,
  MapPin,
  MoonStar,
  Mountain,
  Ship,
  SquareParking,
  Sun,
  TentTree,
  Ticket,
  Trees,
  UserRound,
  Utensils,
  Waves,
} from "lucide-react";

const REGISTRY: Record<string, LucideIcon> = {
  mountain: Mountain,
  waves: Waves,
  utensils: Utensils,
  landmark: Landmark,
  "tent-tree": TentTree,
  trees: Trees,
  sun: Sun,
  camera: Camera,
  ticket: Ticket,
  coffee: Coffee,
  fish: Fish,
  ship: Ship,
  bike: Bike,
  footprints: Footprints,
  "square-parking": SquareParking,
  "moon-star": MoonStar,
  home: Home,
  "bed-double": BedDouble,
  "user-round": UserRound,
};

export function getIcon(nama: string): LucideIcon {
  return REGISTRY[nama] ?? MapPin;
}

/** Daftar ikon untuk dipilih di form (kategori/fasilitas). */
export const ICON_OPTIONS: { nama: string; Icon: LucideIcon }[] = Object.entries(
  REGISTRY,
).map(([nama, Icon]) => ({ nama, Icon }));
