"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";

type Stat = { value: number; label: string; prefix?: string; suffix?: string; decimals?: number };

type StatsProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  stats?: ReadonlyArray<Stat>;
  className?: string;
};

function CountUp({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const format = (value: number) => value.toLocaleString("it-IT", { minimumFractionDigits: stat.decimals ?? 0, maximumFractionDigits: stat.decimals ?? 0, useGrouping: "always" });

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(stat.value);
      return;
    }
    const controls = animate(0, stat.value, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: setDisplay });
    return () => controls.stop();
  }, [inView, reduce, stat.value]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">
        {stat.prefix}
        {format(stat.value)}
        {stat.suffix}
      </span>
      <span aria-hidden="true">
        {stat.prefix}
        {format(display)}
        {stat.suffix}
      </span>
    </span>
  );
}

function Stats({
  eyebrow = "In numeri",
  title = "Cresciamo insieme ai nostri clienti",
  description = "Dati aggiornati all'ultimo trimestre.",
  stats = [
    { value: 4200, label: "aziende attive", suffix: "+" },
    { value: 1.8, label: "miliardi di euro gestiti", prefix: "€ ", suffix: " mld", decimals: 1 },
    { value: 99.99, label: "uptime negli ultimi 12 mesi", suffix: "%", decimals: 2 },
    { value: 38, label: "paesi serviti" },
  ],
  className,
}: StatsProps) {
  return (
    <section data-slot="stats" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2 bg-card p-8">
              <dt className="order-2 text-body-sm text-muted-foreground">{stat.label}</dt>
              <dd className="order-1 text-display-sm tracking-tight">
                <CountUp stat={stat} />
              </dd>
            </div>
          ))}
        </dl>
      </BlockContainer>
    </section>
  );
}

export { Stats };
