"use client";

import { useId } from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";

const data = [
  { month: "Jun", revenue: 18400 },
  { month: "Jul", revenue: 21200 },
  { month: "Aug", revenue: 19800 },
  { month: "Sep", revenue: 24600 },
  { month: "Oct", revenue: 27900 },
  { month: "Nov", revenue: 31200 },
];

const config = { revenue: { label: "Revenue", color: "var(--chart-1)" } } satisfies ChartConfig;

const usd = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function ChartArea() {
  const fill = `fill-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <ChartContainer config={config} className="aspect-auto h-64 w-full">
      <AreaChart data={data} margin={{ left: 12, right: 12, top: 8 }}>
        <defs>
          <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-revenue)" stopOpacity={0.35} />
            <stop offset="95%" stopColor="var(--color-revenue)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent valueFormatter={usd} />} />
        <Area dataKey="revenue" type="natural" fill={`url(#${fill})`} stroke="var(--color-revenue)" strokeWidth={2} />
      </AreaChart>
    </ChartContainer>
  );
}
