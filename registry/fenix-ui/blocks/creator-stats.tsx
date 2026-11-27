"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Eye, Heart, TrendingDown, TrendingUp, UserPlus, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaPlaceholder } from "@/registry/fenix-ui/blocks/media-placeholder";
import { compact } from "@/registry/fenix-ui/blocks/social-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type Period = "7" | "28" | "90";

const factor: Record<Period, number> = { "7": 0.28, "28": 1, "90": 2.9 };

function series(seed: number, points: number, trend: number): Array<number> {
  let value = 50;
  let state = seed;
  return Array.from({ length: points }, (_, index) => {
    state = (state * 16807) % 2147483647;
    value = Math.max(5, value + ((state / 2147483647) - 0.5) * 18 + trend);
    return Math.round(value + Math.sin(index / 2) * 4);
  });
}

function Sparkline({ values, up }: { values: ReadonlyArray<number>; up: boolean }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const path = values.map((value, index) => `${index === 0 ? "M" : "L"}${Math.round((index / (values.length - 1)) * 1000) / 10},${Math.round((30 - ((value - min) / (max - min || 1)) * 26 - 2) * 10) / 10}`).join(" ");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className={cn("h-10 w-full", up ? "text-success-text" : "text-danger-text")} aria-hidden="true">
      <motion.path d={path} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} />
    </svg>
  );
}

const kpis: ReadonlyArray<{ id: string; label: string; icon: LucideIcon; base: number; change: number; money?: boolean; seed: number }> = [
  { id: "views", label: "Visualizzazioni", icon: Eye, base: 482000, change: 18.4, seed: 3 },
  { id: "followers", label: "Nuovi follower", icon: UserPlus, base: 3120, change: 9.1, seed: 7 },
  { id: "engagement", label: "Interazioni", icon: Heart, base: 41800, change: -3.2, seed: 11 },
  { id: "revenue", label: "Guadagni", icon: Wallet, base: 1860, change: 12.7, money: true, seed: 13 },
];

const topPosts = [
  { seed: 11, title: "Prima neve sulle Grigne", views: 184000, likes: 12800, rate: 7.0 },
  { seed: 41, title: "Quattro paesi in Liguria", views: 96000, likes: 6100, rate: 6.4 },
  { seed: 229, title: "Nebbia sulla valle", views: 71000, likes: 3900, rate: 5.5 },
];

const ages = [
  { label: "18–24", value: 18 },
  { label: "25–34", value: 41 },
  { label: "35–44", value: 24 },
  { label: "45–54", value: 11 },
  { label: "55+", value: 6 },
];

const cities = [
  { label: "Milano", value: 22 },
  { label: "Roma", value: 14 },
  { label: "Torino", value: 9 },
  { label: "Bologna", value: 7 },
];

function CreatorStats({ className }: { className?: string }) {
  const [period, setPeriod] = useState<Period>("28");
  const data = useMemo(() => kpis.map((kpi) => ({ ...kpi, value: Math.round(kpi.base * factor[period]), values: series(kpi.seed + Number(period), period === "7" ? 7 : 14, kpi.change > 0 ? 1.5 : -1) })), [period]);

  return (
    <section data-slot="creator-stats" aria-label="Statistiche del creator" className={cn("flex flex-col gap-5", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-title-sm">Statistiche</h2>
          <p className="text-footnote text-muted-foreground">Rispetto ai {period} giorni precedenti</p>
        </div>
        <SegmentedControl value={period} onValueChange={setPeriod} size="sm" aria-label="Periodo">
          <SegmentedControlItem value="7">7 giorni</SegmentedControlItem>
          <SegmentedControlItem value="28">28 giorni</SegmentedControlItem>
          <SegmentedControlItem value="90">90 giorni</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {data.map((kpi) => {
          const up = kpi.change >= 0;
          return (
            <li key={kpi.id} className="flex flex-col gap-2 rounded-3xl border border-border bg-card p-4">
              <span className="flex items-center gap-2 text-footnote text-muted-foreground">
                <kpi.icon className="size-4" aria-hidden="true" />
                {kpi.label}
              </span>
              <span className="text-title tabular-nums">{kpi.money ? new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(kpi.value) : compact(kpi.value)}</span>
              <span className={cn("flex items-center gap-1 text-caption tabular-nums", up ? "text-success-text" : "text-danger-text")}>
                {up ? <TrendingUp className="size-3.5" aria-hidden="true" /> : <TrendingDown className="size-3.5" aria-hidden="true" />}
                {kpi.change.toLocaleString("it-IT", { signDisplay: "always", maximumFractionDigits: 1 })}%
              </span>
              <Sparkline key={period} values={kpi.values} up={up} />
            </li>
          );
        })}
      </ul>
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-4">
          <h3 className="text-body-sm font-medium">Post migliori</h3>
          <ol className="flex flex-col gap-2">
            {topPosts.map((post, index) => (
              <li key={post.seed} className="flex items-center gap-3">
                <span className="w-4 text-caption font-semibold tabular-nums text-muted-foreground">{index + 1}</span>
                <span className="size-12 shrink-0 overflow-hidden rounded-xl">
                  <MediaPlaceholder seed={post.seed} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-body-sm font-medium">{post.title}</span>
                  <span className="text-caption text-muted-foreground">
                    {compact(Math.round(post.views * factor[period]))} visualizzazioni · {compact(Math.round(post.likes * factor[period]))} mi piace
                  </span>
                </span>
                <span className="rounded-full bg-success-soft px-2 py-0.5 text-caption font-medium tabular-nums text-success-text">{post.rate.toLocaleString("it-IT")}%</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-4">
          <h3 className="text-body-sm font-medium">Pubblico</h3>
          <div className="flex h-28 items-end gap-2" role="img" aria-label={`Età del pubblico: ${ages.map((age) => `${age.label} ${age.value}%`).join(", ")}`}>
            {ages.map((age, index) => (
              <span key={age.label} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="text-caption tabular-nums text-muted-foreground">{age.value}%</span>
                <motion.span className="w-full rounded-t-lg bg-primary" initial={{ height: 0 }} whileInView={{ height: `${age.value * 1.6}px` }} viewport={{ once: true }} transition={{ ...spring.smooth, delay: index * 0.05 }} style={{ opacity: 0.5 + age.value / 82 }} />
                <span className="text-caption text-muted-foreground">{age.label}</span>
              </span>
            ))}
          </div>
          <ul className="flex flex-col gap-1.5 border-t border-border pt-3 text-footnote">
            {cities.map((city) => (
              <li key={city.label} className="grid grid-cols-[5rem_1fr_2.5rem] items-center gap-2">
                <span>{city.label}</span>
                <span className="h-1.5 overflow-hidden rounded-full bg-fenix-gray-4">
                  <span className="block h-full rounded-full bg-primary" style={{ width: `${city.value * 4}%` }} />
                </span>
                <span className="text-right tabular-nums text-muted-foreground">{city.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export { CreatorStats };
