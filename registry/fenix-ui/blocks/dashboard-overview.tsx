"use client";

import { useId, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ArrowDownRight, ArrowUpRight, Download, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { activity as demoActivity, euro, generateCustomers, hueOf, initials, type ActivityItem } from "@/registry/fenix-ui/blocks/app-demo-data";
import { AppPageHeader } from "@/registry/fenix-ui/blocks/app-page-header";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/registry/fenix-ui/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type Kpi = { title: string; value: string; delta: string; positive: boolean; series: ReadonlyArray<number> };

type DashboardOverviewProps = {
  title?: string;
  description?: string;
  kpis?: ReadonlyArray<Kpi>;
  activity?: ReadonlyArray<ActivityItem>;
  className?: string;
};

const months = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
const revenue = months.map((mese, index) => ({ mese, ricavi: 24000 + index * 1500 + ((index * 7919) % 4000), costi: 15000 + index * 600 + ((index * 3301) % 2500) }));
const channels = [
  { canale: "Ricerca", clienti: 182 },
  { canale: "Social", clienti: 124 },
  { canale: "Referral", clienti: 96 },
  { canale: "Email", clienti: 71 },
  { canale: "Diretto", clienti: 58 },
];

const revenueConfig = { ricavi: { label: "Ricavi", color: "var(--chart-1)" }, costi: { label: "Costi", color: "var(--chart-2)" } } satisfies ChartConfig;
const channelConfig = { clienti: { label: "Nuovi clienti", color: "var(--chart-1)" } } satisfies ChartConfig;

const defaultKpis: ReadonlyArray<Kpi> = [
  { title: "Ricavi del mese", value: euro(41820), delta: "+9,3%", positive: true, series: [8, 10, 9, 12, 11, 14, 16] },
  { title: "Clienti attivi", value: "1.133", delta: "+4,1%", positive: true, series: [10, 11, 11, 12, 13, 13, 14] },
  { title: "Ricavo per cliente", value: euro(36.9, 2), delta: "+2,4%", positive: true, series: [9, 9, 10, 10, 11, 10, 12] },
  { title: "Abbandono", value: "1,9%", delta: "+0,2 pt", positive: false, series: [5, 4, 5, 6, 5, 7, 8] },
];

function Sparkline({ series, positive }: { series: ReadonlyArray<number>; positive: boolean }) {
  const max = Math.max(...series);
  const min = Math.min(...series);
  const points = series.map((value, index) => `${(index / (series.length - 1)) * 100},${30 - ((value - min) / (max - min || 1)) * 26}`).join(" ");
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true" className="h-8 w-24">
      <polyline points={points} fill="none" stroke={positive ? "var(--fenix-green-9)" : "var(--fenix-red-9)"} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DashboardOverview({ title = "Panoramica", description = "Novembre 2026 · aggiornato 2 minuti fa", kpis = defaultKpis, activity = demoActivity, className }: DashboardOverviewProps) {
  const id = useId().replace(/:/g, "");
  const [range, setRange] = useState<"12m" | "6m">("12m");
  const top = generateCustomers(40)
    .sort((a, b) => b.mrr - a.mrr)
    .slice(0, 5);
  const data = range === "12m" ? revenue : revenue.slice(-6);

  return (
    <div data-slot="dashboard-overview" className={cn("flex flex-col", className)}>
      <AppPageHeader
        title={title}
        description={description}
        actions={
          <>
            <Button variant="outline">
              <Download />
              Esporta
            </Button>
            <Button>
              <Plus />
              Nuovo cliente
            </Button>
          </>
        }
      />
      <div className="flex flex-col gap-4 p-4 md:p-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((kpi) => (
            <Card key={kpi.title} className="gap-3">
              <CardHeader>
                <CardDescription>{kpi.title}</CardDescription>
                <CardAction>
                  <Badge variant={kpi.positive ? "success" : "danger"} size="sm">
                    {kpi.positive ? <ArrowUpRight /> : <ArrowDownRight />}
                    {kpi.delta}
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="flex items-end justify-between gap-2">
                <span className="text-title-lg tabular-nums">{kpi.value}</span>
                <Sparkline series={kpi.series} positive={kpi.positive} />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Ricavi e costi</CardTitle>
              <CardDescription>{range === "12m" ? "Ultimi 12 mesi" : "Ultimi 6 mesi"}</CardDescription>
              <CardAction>
                <SegmentedControl value={range} onValueChange={setRange} size="sm" aria-label="Periodo">
                  <SegmentedControlItem value="6m">6 mesi</SegmentedControlItem>
                  <SegmentedControlItem value="12m">12 mesi</SegmentedControlItem>
                </SegmentedControl>
              </CardAction>
            </CardHeader>
            <CardContent>
              <ChartContainer config={revenueConfig} className="aspect-auto h-72 w-full">
                <AreaChart data={data} margin={{ left: 4, right: 12, top: 8 }}>
                  <defs>
                    <linearGradient id={`${id}-ricavi`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-ricavi)" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="var(--color-ricavi)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id={`${id}-costi`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-costi)" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="var(--color-costi)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="mese" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} width={44} tickFormatter={(value: number) => `${Math.round(value / 1000)}k`} />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" valueFormatter={(value: number) => euro(value)} />} />
                  <Area dataKey="costi" type="natural" fill={`url(#${id}-costi)`} stroke="var(--color-costi)" strokeWidth={2} />
                  <Area dataKey="ricavi" type="natural" fill={`url(#${id}-ricavi)`} stroke="var(--color-ricavi)" strokeWidth={2} />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Nuovi clienti per canale</CardTitle>
              <CardDescription>Novembre</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={channelConfig} className="aspect-auto h-72 w-full">
                <BarChart data={channels} layout="vertical" margin={{ left: 4, right: 16 }}>
                  <CartesianGrid horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="canale" tickLine={false} axisLine={false} width={64} />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                  <Bar dataKey="clienti" fill="var(--color-clienti)" radius={6} maxBarSize={28} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Clienti principali</CardTitle>
              <CardDescription>Per ricavo mensile</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col divide-y divide-border">
                {top.map((customer) => (
                  <li key={customer.id} className="flex items-center gap-3 py-3">
                    <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full text-caption font-medium text-white" style={{ background: `oklch(0.6 0.15 ${hueOf(customer.company)})` }}>
                      {initials(customer.company)}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-body-sm font-medium">{customer.company}</span>
                      <span className="truncate text-caption text-muted-foreground">
                        {customer.plan} · {customer.seats} posti
                      </span>
                    </span>
                    <span className="text-body-sm tabular-nums">{euro(customer.mrr)}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Attività recente</CardTitle>
              <CardDescription>Il tuo team, in tempo reale</CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="relative flex flex-col gap-5 border-l border-border pl-5">
                {activity.map((item) => (
                  <li key={item.id} className="relative text-body-sm">
                    <span aria-hidden="true" className={cn("absolute -left-[1.6rem] top-1 size-2.5 rounded-full ring-4 ring-card", item.kind === "payment" ? "bg-fenix-green-9" : item.kind === "comment" ? "bg-fenix-amber-9" : "bg-primary")} />
                    <span className="font-medium">{item.actor}</span> {item.action} <span className="font-medium">{item.target}</span>
                    <span className="block text-caption text-muted-foreground">{item.time}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export { DashboardOverview };
