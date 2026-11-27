"use client";

import { useId, useMemo, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUp, TrendingDown, TrendingUp } from "lucide-react";
import { Area, AreaChart, XAxis, YAxis } from "recharts";
import { cn } from "@/lib/utils";
import { AnimatedAmount } from "@/registry/fenix-ui/blocks/animated-amount";
import { holdings as demo, money, type Holding } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type Range = "1S" | "1M" | "6M" | "1A" | "MAX";

const ranges: Record<Range, { points: number; drift: number; label: (index: number, total: number) => string }> = {
  "1S": { points: 7, drift: 0.012, label: (index) => ["lun", "mar", "mer", "gio", "ven", "sab", "dom"][index] ?? "" },
  "1M": { points: 30, drift: 0.034, label: (index) => `${index + 1}` },
  "6M": { points: 26, drift: 0.081, label: (index) => `S${index + 1}` },
  "1A": { points: 12, drift: 0.142, label: (index) => ["dic", "gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov"][index] ?? "" },
  MAX: { points: 20, drift: 0.38, label: (index) => `${2022 + Math.floor(index / 4)}` },
};

const kinds: Record<Holding["kind"], { label: string; color: string }> = {
  etf: { label: "ETF", color: "var(--chart-1)" },
  azione: { label: "Azioni", color: "var(--chart-2)" },
  obbligazione: { label: "Obbligazioni", color: "var(--chart-3)" },
  crypto: { label: "Crypto", color: "var(--chart-4)" },
};

const config = { valore: { label: "Valore", color: "var(--chart-1)" } } satisfies ChartConfig;

type SortKey = "value" | "gain" | "change";

function Portfolio({ holdings = demo, className }: { holdings?: ReadonlyArray<Holding>; className?: string }) {
  const id = useId().replace(/:/g, "");
  const [range, setRange] = useState<Range>("1A");
  const [sort, setSort] = useState<{ key: SortKey; desc: boolean }>({ key: "value", desc: true });

  const rows = holdings.map((holding) => {
    const value = holding.quantity * holding.price;
    const cost = holding.quantity * holding.cost;
    return { ...holding, value, gain: value - cost, gainPercent: ((value - cost) / cost) * 100 };
  });
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  const invested = rows.reduce((sum, row) => sum + row.quantity * row.cost, 0);
  const day = rows.reduce((sum, row) => sum + row.value * (row.change / 100), 0);

  const series = useMemo(() => {
    const spec = ranges[range];
    return Array.from({ length: spec.points }, (_, index) => {
      const t = index / Math.max(1, spec.points - 1);
      const wobble = Math.sin(index * 1.9) * 0.011 + Math.cos(index * 0.7) * 0.008;
      const value = index === spec.points - 1 ? total : total * (1 - spec.drift * (1 - t) + wobble * (1 - t * 0.5));
      return { punto: spec.label(index, spec.points), valore: Math.round(value * 100) / 100 };
    });
  }, [range, total]);
  const start = series[0]?.valore ?? total;
  const rangeChange = total - start;

  const allocation = (Object.keys(kinds) as Array<Holding["kind"]>).map((kind) => ({ kind, value: rows.filter((row) => row.kind === kind).reduce((sum, row) => sum + row.value, 0) })).filter((item) => item.value > 0);

  const sorted = [...rows].sort((a, b) => {
    const key = sort.key === "value" ? "value" : sort.key === "gain" ? "gainPercent" : "change";
    return (sort.desc ? -1 : 1) * (a[key] - b[key]);
  });

  const header = (key: SortKey, label: string) => (
    <th scope="col" aria-sort={sort.key === key ? (sort.desc ? "descending" : "ascending") : "none"} className="px-3 py-2 text-right font-medium">
      <button type="button" onClick={() => setSort((current) => ({ key, desc: current.key === key ? !current.desc : true }))} className="inline-flex items-center gap-1 hover:text-foreground">
        {label}
        {sort.key === key && (sort.desc ? <ArrowDown className="size-3" aria-hidden="true" /> : <ArrowUp className="size-3" aria-hidden="true" />)}
      </button>
    </th>
  );

  return (
    <section data-slot="portfolio" aria-label="Portafoglio" className={cn("flex flex-col gap-6 rounded-[2rem] border border-border bg-card p-5 sm:p-6", className)}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-body-sm text-muted-foreground">Valore del portafoglio</p>
          <p className="text-display-sm tracking-tight">
            <AnimatedAmount value={total} />
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-footnote">
            <span className={cn("flex items-center gap-1 tabular-nums", rangeChange >= 0 ? "text-success-text" : "text-danger-text")}>
              {rangeChange >= 0 ? <TrendingUp className="size-3.5" aria-hidden="true" /> : <TrendingDown className="size-3.5" aria-hidden="true" />}
              {money(rangeChange, "EUR", { sign: true })} ({((rangeChange / start) * 100).toLocaleString("it-IT", { maximumFractionDigits: 1, signDisplay: "always" })}%)
            </span>
            <span className="text-muted-foreground">
              Oggi <span className={cn("tabular-nums", day >= 0 ? "text-success-text" : "text-danger-text")}>{money(day, "EUR", { sign: true })}</span>
            </span>
          </p>
        </div>
        <SegmentedControl value={range} onValueChange={setRange} size="sm" aria-label="Periodo">
          {(Object.keys(ranges) as Array<Range>).map((key) => (
            <SegmentedControlItem key={key} value={key}>
              {key}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <ChartContainer config={config} className="aspect-auto h-56 w-full">
        <AreaChart data={series} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
          <defs>
            <linearGradient id={`${id}-valore`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-valore)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--color-valore)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="punto" tickLine={false} axisLine={false} tickMargin={8} minTickGap={16} />
          <YAxis hide domain={["dataMin - 500", "dataMax + 500"]} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" valueFormatter={(value: number) => money(value)} />} />
          <Area key={range} dataKey="valore" type="monotone" fill={`url(#${id}-valore)`} stroke="var(--color-valore)" strokeWidth={2} />
        </AreaChart>
      </ChartContainer>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Investito", value: money(invested) },
          { label: "Guadagno totale", value: money(total - invested, "EUR", { sign: true }), tone: total >= invested ? "text-success-text" : "text-danger-text" },
          { label: "Rendimento", value: `${(((total - invested) / invested) * 100).toLocaleString("it-IT", { maximumFractionDigits: 1, signDisplay: "always" })}%`, tone: total >= invested ? "text-success-text" : "text-danger-text" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl bg-muted/50 p-3">
            <p className="text-caption text-muted-foreground">{stat.label}</p>
            <p className={cn("text-body font-semibold tabular-nums", stat.tone)}>{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-body-sm font-medium">Allocazione</h3>
        <div className="flex h-3 gap-0.5 overflow-hidden rounded-full" role="img" aria-label={allocation.map((item) => `${kinds[item.kind].label} ${Math.round((item.value / total) * 100)}%`).join(", ")}>
          {allocation.map((item, index) => (
            <motion.span key={item.kind} className="h-full first:rounded-l-full last:rounded-r-full" style={{ background: kinds[item.kind].color }} initial={{ width: 0 }} whileInView={{ width: `${(item.value / total) * 100}%` }} viewport={{ once: true }} transition={{ ...spring.smooth, delay: index * 0.06 }} />
          ))}
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-footnote">
          {allocation.map((item) => (
            <li key={item.kind} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: kinds[item.kind].color }} />
              {kinds[item.kind].label}
              <span className="tabular-nums text-muted-foreground">{Math.round((item.value / total) * 100)}%</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="-mx-5 overflow-x-auto sm:-mx-6">
        <table className="w-full min-w-[36rem] text-body-sm">
          <thead className="text-footnote text-muted-foreground">
            <tr className="border-b border-border">
              <th scope="col" className="px-5 py-2 text-left font-medium sm:px-6">
                Titolo
              </th>
              {header("value", "Valore")}
              {header("change", "Oggi")}
              {header("gain", "Rendimento")}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <motion.tr key={row.symbol} layout transition={spring.snappy} className="border-b border-border last:border-0">
                <th scope="row" className="px-5 py-3 text-left font-normal sm:px-6">
                  <span className="flex items-center gap-3">
                    <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-xl text-caption font-bold bg-[oklch(0.94_0.04_var(--hue))] text-[oklch(0.5_0.15_var(--hue))] dark:bg-[oklch(0.3_0.07_var(--hue))] dark:text-[oklch(0.82_0.12_var(--hue))]" style={{ "--hue": row.hue } as CSSProperties}>
                      {row.symbol.slice(0, 2)}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="font-medium">{row.symbol}</span>
                      <span className="truncate text-caption text-muted-foreground">
                        {row.name} · {row.quantity.toLocaleString("it-IT", { maximumFractionDigits: 4 })} quote
                      </span>
                    </span>
                  </span>
                </th>
                <td className="px-3 py-3 text-right tabular-nums">{money(row.value)}</td>
                <td className={cn("px-3 py-3 text-right tabular-nums", row.change >= 0 ? "text-success-text" : "text-danger-text")}>{row.change.toLocaleString("it-IT", { maximumFractionDigits: 2, minimumFractionDigits: 2, signDisplay: "always" })}%</td>
                <td className={cn("px-3 py-3 pr-5 text-right tabular-nums sm:pr-6", row.gain >= 0 ? "text-success-text" : "text-danger-text")}>
                  <span className="flex flex-col items-end">
                    <span>{row.gainPercent.toLocaleString("it-IT", { maximumFractionDigits: 1, signDisplay: "always" })}%</span>
                    <span className="text-caption">{money(row.gain, "EUR", { sign: true })}</span>
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-caption text-muted-foreground">Dati dimostrativi. I rendimenti passati non sono indicativi di quelli futuri.</p>
    </section>
  );
}

export { Portfolio };
