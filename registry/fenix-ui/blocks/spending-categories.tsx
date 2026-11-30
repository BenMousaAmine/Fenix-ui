"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Cell, Pie, PieChart } from "recharts";
import { cn } from "@/lib/utils";
import { CategoryIcon } from "@/registry/fenix-ui/blocks/transaction-list";
import { categories, money, type Category } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";

type Month = { label: string; spending: Partial<Record<Category, number>>; previous?: number };

const defaultMonths: ReadonlyArray<Month> = [
  { label: "September 2026", spending: { home: 640, groceries: 388, dining: 162, transport: 96, entertainment: 140, health: 58, subscriptions: 41 } },
  { label: "October 2026", spending: { home: 655, groceries: 412, dining: 214, transport: 120, entertainment: 96, health: 63, subscriptions: 41 } },
  { label: "November 2026", spending: { home: 702, groceries: 365, dining: 248, transport: 88, entertainment: 175, health: 63, subscriptions: 54 } },
];

function SpendingCategories({ months = defaultMonths, className }: { months?: ReadonlyArray<Month>; className?: string }) {
  const [index, setIndex] = useState(months.length - 1);
  const [active, setActive] = useState<Category | null>(null);
  const month = months[index] ?? months[0];
  const previous = months[index - 1];

  const rows = useMemo(
    () =>
      (Object.entries(month?.spending ?? {}) as Array<[Category, number]>)
        .sort((a, b) => b[1] - a[1])
        .map(([category, value]) => ({ category, value, label: categories[category].label, fill: `oklch(0.62 0.15 ${categories[category].hue})`, before: previous?.spending[category] })),
    [month, previous],
  );
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  const previousTotal = previous ? Object.values(previous.spending).reduce((sum, value) => sum + (value ?? 0), 0) : null;
  const config = Object.fromEntries(rows.map((row) => [row.category, { label: row.label, color: row.fill }])) satisfies ChartConfig;
  const focus = rows.find((row) => row.category === active);

  return (
    <section data-slot="spending-categories" aria-label="Spending by category" className={cn("flex flex-col gap-5 rounded-3xl border border-border bg-card p-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-title-sm">Where your money goes</h2>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" aria-label="Previous month" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}>
            <ChevronLeft />
          </Button>
          <span className="w-32 text-center text-footnote font-medium" aria-live="polite">
            {month?.label}
          </span>
          <Button variant="ghost" size="icon-sm" aria-label="Next month" disabled={index === months.length - 1} onClick={() => setIndex((value) => value + 1)}>
            <ChevronRight />
          </Button>
        </div>
      </div>
      <div className="grid items-center gap-6 sm:grid-cols-[12rem_1fr]">
        <div className="relative mx-auto size-48">
          <ChartContainer config={config} className="aspect-square size-48">
            <PieChart>
              <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel nameKey="category" valueFormatter={(value: number) => money(value)} />} />
              <Pie data={rows} dataKey="value" nameKey="category" innerRadius={62} outerRadius={88} paddingAngle={2} cornerRadius={6} strokeWidth={0} onMouseLeave={() => setActive(null)} onMouseEnter={(_, slice) => setActive(rows[slice]?.category ?? null)}>
                {rows.map((row) => (
                  <Cell key={row.category} fill={row.fill} opacity={active && active !== row.category ? 0.35 : 1} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-caption text-muted-foreground">{focus ? focus.label : "Total"}</span>
            <span className="text-title-sm tabular-nums">{money(focus ? focus.value : total)}</span>
            {!focus && previousTotal !== null && (
              <span className={cn("text-caption tabular-nums", total > previousTotal ? "text-danger-text" : "text-success-text")}>
                {money(total - previousTotal, "USD", { sign: true })} vs last month
              </span>
            )}
          </div>
        </div>
        <ul className="flex flex-col gap-1">
          {rows.map((row) => {
            const change = row.before ? ((row.value - row.before) / row.before) * 100 : null;
            return (
              <li key={row.category}>
                <button type="button" onMouseEnter={() => setActive(row.category)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(row.category)} onBlur={() => setActive(null)} className={cn("flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", active === row.category && "bg-accent/60")}>
                  <CategoryIcon category={row.category} className="size-8" />
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="flex justify-between gap-2 text-body-sm">
                      <span className="truncate">{row.label}</span>
                      <span className="tabular-nums">{money(row.value)}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-fenix-gray-4">
                        <motion.span className="block h-full rounded-full" style={{ background: row.fill }} initial={false} animate={{ width: `${(row.value / total) * 100}%` }} transition={spring.smooth} />
                      </span>
                      {change !== null && <span className={cn("w-12 text-right text-caption tabular-nums", change > 0 ? "text-danger-text" : "text-success-text")}>{change.toLocaleString("en-US", { maximumFractionDigits: 0, signDisplay: "exceptZero" })}%</span>}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export { SpendingCategories };
