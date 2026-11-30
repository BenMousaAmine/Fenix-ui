"use client";

import { useId, useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowDownLeft, ArrowUpRight, Eye, EyeOff, MoreHorizontal, Plus, TrendingDown, TrendingUp } from "lucide-react";
import { Area, AreaChart } from "recharts";
import { cn } from "@/lib/utils";
import { AnimatedAmount } from "@/registry/fenix-ui/blocks/animated-amount";
import { accounts, money, type Account } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";

type Action = { label: string; icon: LucideIcon; onClick?: () => void };

type BalanceCardProps = {
  account?: Account;
  history?: ReadonlyArray<number>;
  actions?: ReadonlyArray<Action>;
  defaultHidden?: boolean;
  className?: string;
};

const config = { balance: { label: "Balance", color: "var(--chart-1)" } } satisfies ChartConfig;

function demoHistory(end: number): Array<number> {
  let value = end - 1240;
  return Array.from({ length: 30 }, (_, index) => {
    value += Math.round((Math.sin(index * 1.7) * 220 + Math.cos(index * 0.6) * 140 + 45) * 100) / 100;
    if (index === 24) value += 2480;
    if (index === 29) value = end;
    return Math.round(value * 100) / 100;
  });
}

const defaultActions: ReadonlyArray<Action> = [
  { label: "Send", icon: ArrowUpRight },
  { label: "Request", icon: ArrowDownLeft },
  { label: "Top up", icon: Plus },
  { label: "More", icon: MoreHorizontal },
];

function BalanceCard({ account = accounts[0] as Account, history, actions = defaultActions, defaultHidden = false, className }: BalanceCardProps) {
  const id = useId().replace(/:/g, "");
  const [hidden, setHidden] = useState(defaultHidden);
  const points = useMemo(() => (history ?? demoHistory(account.balance)).map((balance, index) => ({ day: index + 1, balance })), [history, account.balance]);
  const first = points[0]?.balance ?? account.balance;
  const delta = account.balance - first;
  const percent = first !== 0 ? (delta / Math.abs(first)) * 100 : 0;
  const up = delta >= 0;

  return (
    <section data-slot="balance-card" aria-label={`${account.name} balance`} className={cn("relative isolate flex flex-col gap-5 overflow-hidden rounded-[2rem] border border-border bg-card p-6", className)}>
      <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-72 rounded-full opacity-60 blur-3xl" style={{ background: `oklch(0.7 0.15 ${account.hue} / 0.35)` }} />
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-body-sm text-muted-foreground">{account.name}</p>
          <p className="text-display-sm tracking-tight">
            <AnimatedAmount value={account.balance} currency={account.currency} hidden={hidden} />
          </p>
          <p className={cn("flex items-center gap-1 text-footnote", up ? "text-success-text" : "text-danger-text")}>
            {up ? <TrendingUp className="size-3.5" aria-hidden="true" /> : <TrendingDown className="size-3.5" aria-hidden="true" />}
            <span className="tabular-nums">{hidden ? "•••" : `${money(delta, account.currency, { sign: true })} (${percent.toLocaleString("en-US", { maximumFractionDigits: 1, signDisplay: "always" })}%)`}</span>
            <span className="text-muted-foreground">in the last 30 days</span>
          </p>
        </div>
        <button type="button" aria-pressed={hidden} aria-label={hidden ? "Show balance" : "Hide balance"} onClick={() => setHidden((value) => !value)} className="flex size-9 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
          {hidden ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      <div className={cn("-mx-6 transition-[filter,opacity] duration-300", hidden && "opacity-40 blur-sm")} aria-hidden={hidden || undefined}>
        <ChartContainer config={config} className="aspect-auto h-24 w-full">
          <AreaChart data={points} margin={{ left: 0, right: 0, top: 4, bottom: 0 }}>
            <defs>
              <linearGradient id={`${id}-balance`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-balance)" stopOpacity={0.35} />
                <stop offset="95%" stopColor="var(--color-balance)" stopOpacity={0} />
              </linearGradient>
            </defs>
            {!hidden && <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel valueFormatter={(value: number) => money(value, account.currency)} />} />}
            <Area dataKey="balance" type="monotone" fill={`url(#${id}-balance)`} stroke="var(--color-balance)" strokeWidth={2} />
          </AreaChart>
        </ChartContainer>
      </div>
      {account.iban && <p className="font-mono text-caption text-muted-foreground">{hidden ? "GB•• •••• •••• ••••" : account.iban}</p>}
      <ul className="grid grid-cols-4 gap-2">
        {actions.map((action) => (
          <li key={action.label}>
            <button type="button" onClick={action.onClick} className="group/action flex w-full flex-col items-center gap-1.5 rounded-2xl py-2 text-caption outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
              <span className="flex size-12 items-center justify-center rounded-full bg-fenix-blue-3 text-fenix-blue-11 transition-transform duration-150 group-hover/action:scale-105 group-active/action:scale-95">
                <action.icon className="size-5" aria-hidden="true" />
              </span>
              {action.label}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export { BalanceCard };
