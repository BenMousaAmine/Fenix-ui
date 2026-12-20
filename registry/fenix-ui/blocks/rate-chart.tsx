"use client";

import { Line, LineChart, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";

const config = { rate: { label: "Rate", color: "var(--chart-1)" } } satisfies ChartConfig;

function RateChart({ history, digits }: { history: Array<{ day: number; rate: number }>; digits: number }) {
  return (
    <ChartContainer config={config} className="aspect-auto h-20 w-full">
      <LineChart data={history} margin={{ left: 0, right: 0, top: 4, bottom: 4 }}>
        <YAxis hide domain={["dataMin", "dataMax"]} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel valueFormatter={(value: number) => value.toLocaleString("en-US", { maximumFractionDigits: digits })} />} />
        <Line dataKey="rate" type="monotone" stroke="var(--color-rate)" strokeWidth={2} dot={false} />
      </LineChart>
    </ChartContainer>
  );
}

export { RateChart };
