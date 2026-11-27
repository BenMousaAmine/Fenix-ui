"use client";

import { useEffect, useId, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Slider } from "@/registry/fenix-ui/ui/slider";

type Billing = "monthly" | "yearly";

type PricingCalculatorProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  seatPrice?: number;
  orderPrice?: number;
  yearlyDiscount?: number;
  cta?: { label: string; href: string };
  className?: string;
};

function useAnimatedNumber(target: number) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (reduce) {
      setValue(target);
      return;
    }
    const controls = animate(value, target, { type: "spring", visualDuration: 0.35, bounce: 0, onUpdate: setValue });
    return () => controls.stop();
  }, [target, reduce]);
  return value;
}

const euro = (value: number) => value.toLocaleString("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" });

function PricingCalculator({
  eyebrow = "Prezzo trasparente",
  title = "Paghi solo quello che usi",
  description = "Sposta i cursori e guarda il prezzo aggiornarsi. Nessun costo nascosto, disdici quando vuoi.",
  seatPrice = 12,
  orderPrice = 0.04,
  yearlyDiscount = 0.2,
  cta = { label: "Inizia con questo piano", href: "#" },
  className,
}: PricingCalculatorProps) {
  const id = useId();
  const [seats, setSeats] = useState(8);
  const [orders, setOrders] = useState(2500);
  const [billing, setBilling] = useState<Billing>("yearly");
  const monthly = seats * seatPrice + orders * orderPrice;
  const total = billing === "yearly" ? monthly * (1 - yearlyDiscount) : monthly;
  const shown = useAnimatedNumber(total);

  return (
    <section data-slot="pricing-calculator" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mx-auto mt-12 grid max-w-4xl overflow-hidden rounded-3xl border border-border bg-card shadow-sm md:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-8 p-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <span id={`${id}-seats`} className="text-body-sm font-medium">
                  Persone nel team
                </span>
                <span className="text-title-sm tabular-nums">{seats}</span>
              </div>
              <Slider value={seats} min={1} max={100} onValueChange={(next) => setSeats(Array.isArray(next) ? (next[0] ?? 1) : next)} aria-labelledby={`${id}-seats`} />
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <span id={`${id}-orders`} className="text-body-sm font-medium">
                  Ordini al mese
                </span>
                <span className="text-title-sm tabular-nums">{orders.toLocaleString("it-IT", { useGrouping: "always" })}</span>
              </div>
              <Slider value={orders} min={0} max={20000} step={250} onValueChange={(next) => setOrders(Array.isArray(next) ? (next[0] ?? 0) : next)} aria-labelledby={`${id}-orders`} />
            </div>
            <SegmentedControl value={billing} onValueChange={setBilling} aria-label="Fatturazione">
              <SegmentedControlItem value="monthly">Mensile</SegmentedControlItem>
              <SegmentedControlItem value="yearly">Annuale −{Math.round(yearlyDiscount * 100)}%</SegmentedControlItem>
            </SegmentedControl>
          </div>
          <div className="flex flex-col justify-between gap-6 border-t border-border bg-muted/50 p-8 md:border-l md:border-t-0">
            <div>
              <p className="text-footnote text-muted-foreground">Totale stimato</p>
              <p className="mt-2 text-display-sm tracking-tight tabular-nums" aria-live="polite">
                {euro(shown)}
                <span className="text-body text-muted-foreground"> /mese</span>
              </p>
              <p className="mt-2 text-footnote text-muted-foreground">
                {seats} × {euro(seatPrice)} + {orders.toLocaleString("it-IT", { useGrouping: "always" })} ordini × {orderPrice.toLocaleString("it-IT", { style: "currency", currency: "EUR" })}
                {billing === "yearly" && `, sconto annuale incluso`}
              </p>
            </div>
            <a href={cta.href} className={cn(buttonVariants({ size: "lg" }), "w-full")}>
              {cta.label}
              <ArrowRight />
            </a>
          </div>
        </div>
      </BlockContainer>
    </section>
  );
}

export { PricingCalculator };
