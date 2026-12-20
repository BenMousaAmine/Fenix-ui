"use client";

import { useId } from "react";
import { Area, AreaChart } from "recharts";
import { money, type Account } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";

const config = { balance: { label: "Balance", color: "var(--chart-1)" } } satisfies ChartConfig;

type BalanceChartProps = {
  points: Array<{ day: number; balance: number }>;
  currency: Account["currency"];
  hidden: boolean;
};

function BalanceChart({ points, currency, hidden }: BalanceChartProps) {
  const id = useId().replace(/:/g, "");
  return (
    <ChartContainer config={config} className="aspect-auto h-24 w-full">
      <AreaChart data={points} margin={{ left: 0, right: 0, top: 4, bottom: 0 }}>
        <defs>
          <linearGradient id={`${id}-balance`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-balance)" stopOpacity={0.35} />
            <stop offset="95%" stopColor="var(--color-balance)" stopOpacity={0} />
          </linearGradient>
        </defs>
        {!hidden && <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel valueFormatter={(value: number) => money(value, currency)} />} />}
        <Area dataKey="balance" type="monotone" fill={`url(#${id}-balance)`} stroke="var(--color-balance)" strokeWidth={2} />
      </AreaChart>
    </ChartContainer>
  );
}

export { BalanceChart };
