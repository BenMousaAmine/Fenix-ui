"use client";

import { useId } from "react";
import { Area, AreaChart, XAxis, YAxis } from "recharts";
import { money } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";

const config = { value: { label: "Value", color: "var(--chart-1)" } } satisfies ChartConfig;

function PortfolioChart({ series, range }: { series: Array<{ point: string; value: number }>; range: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <ChartContainer config={config} className="aspect-auto h-56 w-full">
      <AreaChart data={series} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
        <defs>
          <linearGradient id={`${id}-value`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-value)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--color-value)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="point" tickLine={false} axisLine={false} tickMargin={8} minTickGap={16} />
        <YAxis hide domain={["dataMin - 500", "dataMax + 500"]} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" valueFormatter={(value: number) => money(value)} />} />
        <Area key={range} dataKey="value" type="monotone" fill={`url(#${id}-value)`} stroke="var(--color-value)" strokeWidth={2} />
      </AreaChart>
    </ChartContainer>
  );
}

export { PortfolioChart };
