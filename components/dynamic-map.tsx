"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

// Muat komponen peta secara dinamis dengan menonaktifkan Server-Side Rendering
const Map = dynamic(() => import("./map"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-muted">
      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
    </div>
  ),
});

interface DynamicMapProps {
  lat: number;
  lng: number;
  nama: string;
}

export function DynamicMap({ lat, lng, nama }: DynamicMapProps) {
  return <Map lat={lat} lng={lng} nama={nama} />;
}
