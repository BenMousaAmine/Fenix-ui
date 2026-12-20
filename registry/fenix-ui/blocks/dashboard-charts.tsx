"use client";

import { useId } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { money } from "@/registry/fenix-ui/blocks/app-demo-data";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";

const revenueConfig = { revenue: { label: "Revenue", color: "var(--chart-1)" }, costs: { label: "Costs", color: "var(--chart-2)" } } satisfies ChartConfig;
const channelConfig = { customers: { label: "New customers", color: "var(--chart-1)" } } satisfies ChartConfig;

function RevenueChart({ data }: { data: Array<{ month: string; revenue: number; costs: number }> }) {
  const id = useId().replace(/:/g, "");
  return (
    <ChartContainer config={revenueConfig} className="aspect-auto h-72 w-full">
      <AreaChart data={data} margin={{ left: 4, right: 12, top: 8 }}>
        <defs>
          <linearGradient id={`${id}-revenue`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-revenue)" stopOpacity={0.35} />
            <stop offset="95%" stopColor="var(--color-revenue)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id={`${id}-costs`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-costs)" stopOpacity={0.25} />
            <stop offset="95%" stopColor="var(--color-costs)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={44} tickFormatter={(value: number) => `${Math.round(value / 1000)}k`} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" valueFormatter={(value: number) => money(value)} />} />
        <Area dataKey="costs" type="natural" fill={`url(#${id}-costs)`} stroke="var(--color-costs)" strokeWidth={2} />
        <Area dataKey="revenue" type="natural" fill={`url(#${id}-revenue)`} stroke="var(--color-revenue)" strokeWidth={2} />
      </AreaChart>
    </ChartContainer>
  );
}

function ChannelChart({ data }: { data: Array<{ channel: string; customers: number }> }) {
  return (
    <ChartContainer config={channelConfig} className="aspect-auto h-72 w-full">
      <BarChart data={data} layout="vertical" margin={{ left: 4, right: 16 }}>
        <CartesianGrid horizontal={false} />
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="channel" tickLine={false} axisLine={false} width={64} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Bar dataKey="customers" fill="var(--color-customers)" radius={6} maxBarSize={28} />
      </BarChart>
    </ChartContainer>
  );
}

export { ChannelChart, RevenueChart };
