"use client";

import { useId, useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpDown, Info } from "lucide-react";
import { Line, LineChart, YAxis } from "recharts";
import { cn } from "@/lib/utils";
import { convert, money, rates } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";

const names: Record<string, string> = { EUR: "Euro", USD: "Dollaro USA", GBP: "Sterlina", CHF: "Franco svizzero", JPY: "Yen", SEK: "Corona svedese" };
const flags: Record<string, string> = { EUR: "🇪🇺", USD: "🇺🇸", GBP: "🇬🇧", CHF: "🇨🇭", JPY: "🇯🇵", SEK: "🇸🇪" };

const config = { tasso: { label: "Tasso", color: "var(--chart-1)" } } satisfies ChartConfig;

type CurrencyConverterProps = {
  defaultFrom?: string;
  defaultTo?: string;
  defaultAmount?: number;
  fee?: number;
  className?: string;
};

function CurrencyConverter({ defaultFrom = "EUR", defaultTo = "USD", defaultAmount = 1000, fee = 0.0035, className }: CurrencyConverterProps) {
  const id = useId();
  const [from, setFrom] = useState(defaultFrom);
  const [to, setTo] = useState(defaultTo);
  const [raw, setRaw] = useState(String(defaultAmount));
  const [turns, setTurns] = useState(0);
  const currencies = Object.keys(rates);
  const items = currencies.map((code) => ({ value: code, label: `${flags[code] ?? ""} ${code}` }));

  const amount = Number(raw.replace(/\./g, "").replace(",", ".")) || 0;
  const rate = convert(1, from, to);
  const feeValue = Math.round(amount * fee * 100) / 100;
  const received = convert(amount - feeValue, from, to);

  const history = useMemo(
    () =>
      Array.from({ length: 30 }, (_, index) => ({
        giorno: index + 1,
        tasso: Math.round(rate * (1 + Math.sin(index / 3.2) * 0.012 + Math.cos(index / 1.7) * 0.004 - (29 - index) * 0.0004) * 10000) / 10000,
      })),
    [rate],
  );
  const first = history[0]?.tasso ?? rate;
  const change = ((rate - first) / first) * 100;
  const digits = rate < 10 ? 4 : 2;

  const swap = () => {
    setFrom(to);
    setTo(from);
    setTurns((value) => value + 1);
  };

  const currencySelect = (value: string, onChange: (next: string) => void, label: string) => (
    <Select items={items} value={value} onValueChange={(next) => onChange(String(next))}>
      <SelectTrigger aria-label={label} className="w-32 min-w-0 shrink-0">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {currencies.map((code) => (
          <SelectItem key={code} value={code}>
            {flags[code]} {code} · {names[code]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );

  return (
    <section data-slot="currency-converter" aria-label="Cambio valuta" className={cn("flex flex-col gap-5 rounded-[2rem] border border-border bg-card p-5", className)}>
      <h2 className="text-title-sm">Cambia valuta</h2>
      <div className="relative flex flex-col gap-2">
        <div className="flex items-center gap-3 rounded-2xl bg-muted/60 p-3">
          <div className="flex min-w-0 flex-1 flex-col">
            <label htmlFor={`${id}-from`} className="text-caption text-muted-foreground">
              Invii
            </label>
            <input id={`${id}-from`} inputMode="decimal" value={raw} onChange={(event) => setRaw(event.target.value.replace(/[^\d.,]/g, ""))} className="w-full bg-transparent text-title tabular-nums outline-none" />
          </div>
          {currencySelect(from, (next) => (next === to ? swap() : setFrom(next)), "Valuta di partenza")}
        </div>
        <motion.span animate={{ rotate: turns * 180 }} transition={spring.release} className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          <Button variant="outline" size="icon" aria-label="Inverti le valute" onClick={swap} className="rounded-full bg-card shadow-sm">
            <ArrowUpDown />
          </Button>
        </motion.span>
        <div className="flex items-center gap-3 rounded-2xl bg-muted/60 p-3">
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-caption text-muted-foreground">Ricevono</span>
            <output htmlFor={`${id}-from`} aria-live="polite" className="truncate text-title tabular-nums">
              {money(received, to).replace(/[^\d.,−-]/g, "").trim()}
            </output>
          </div>
          {currencySelect(to, (next) => (next === from ? swap() : setTo(next)), "Valuta di arrivo")}
        </div>
      </div>
      <dl className="flex flex-col gap-2 text-body-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Tasso</dt>
          <dd className="tabular-nums">
            1 {from} = {rate.toLocaleString("it-IT", { maximumFractionDigits: digits, minimumFractionDigits: digits })} {to}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="flex items-center gap-1 text-muted-foreground">
            Commissione {(fee * 100).toLocaleString("it-IT")}%
            <Info className="size-3.5" aria-hidden="true" />
          </dt>
          <dd className="tabular-nums">−{money(feeValue, from)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Arrivo</dt>
          <dd>Entro pochi secondi</dd>
        </div>
      </dl>
      <div className="flex flex-col gap-2 rounded-2xl border border-border p-3">
        <div className="flex items-baseline justify-between text-footnote">
          <span className="text-muted-foreground">Ultimi 30 giorni</span>
          <span className={cn("tabular-nums", change >= 0 ? "text-success-text" : "text-danger-text")}>{change.toLocaleString("it-IT", { maximumFractionDigits: 2, signDisplay: "always" })}%</span>
        </div>
        <ChartContainer config={config} className="aspect-auto h-20 w-full">
          <LineChart data={history} margin={{ left: 0, right: 0, top: 4, bottom: 4 }}>
            <YAxis hide domain={["dataMin", "dataMax"]} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel valueFormatter={(value: number) => value.toLocaleString("it-IT", { maximumFractionDigits: digits })} />} />
            <Line dataKey="tasso" type="monotone" stroke="var(--color-tasso)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </div>
      <Button size="lg" disabled={amount <= 0}>
        Cambia {money(amount, from)}
      </Button>
    </section>
  );
}

export { CurrencyConverter };
