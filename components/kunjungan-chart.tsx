"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
  kunjungan: { label: "Kunjungan", color: "var(--chart-1)" },
} satisfies ChartConfig;

export interface KunjunganDatum {
  nama: string;
  kunjungan: number;
}

/** Grafik batang horizontal: jumlah kunjungan per destinasi. */
export function KunjunganChart({ data }: { data: KunjunganDatum[] }) {
  return (
    <ChartContainer config={chartConfig} className="h-[360px] w-full">
      <BarChart
        accessibilityLayer
        data={data}
        layout="vertical"
        margin={{ left: 8, right: 24 }}
      >
        <CartesianGrid horizontal={false} />
        <XAxis type="number" dataKey="kunjungan" hide />
        <YAxis
          dataKey="nama"
          type="category"
          tickLine={false}
          axisLine={false}
          width={124}
          tickFormatter={(value: string) =>
            value.length > 16 ? `${value.slice(0, 15)}…` : value
          }
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="kunjungan" fill="var(--color-kunjungan)" radius={5} />
      </BarChart>
    </ChartContainer>
  );
}
