"use client";

import { Cell, Pie, PieChart } from "recharts";
import { money, type Category } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";

type SpendingChartProps = {
  rows: Array<{ category: Category; label: string; value: number; fill: string }>;
  active: Category | null;
  onActiveChange: (category: Category | null) => void;
};

function SpendingChart({ rows, active, onActiveChange }: SpendingChartProps) {
  const config = Object.fromEntries(rows.map((row) => [row.category, { label: row.label, color: row.fill }])) satisfies ChartConfig;
  return (
    <ChartContainer config={config} className="aspect-square size-48">
      <PieChart>
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel nameKey="category" valueFormatter={(value: number) => money(value)} />} />
        <Pie data={rows} dataKey="value" nameKey="category" innerRadius={62} outerRadius={88} paddingAngle={2} cornerRadius={6} strokeWidth={0} onMouseLeave={() => onActiveChange(null)} onMouseEnter={(_, slice) => onActiveChange(rows[slice]?.category ?? null)}>
          {rows.map((row) => (
            <Cell key={row.category} fill={row.fill} opacity={active && active !== row.category ? 0.35 : 1} />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}

export { SpendingChart };
