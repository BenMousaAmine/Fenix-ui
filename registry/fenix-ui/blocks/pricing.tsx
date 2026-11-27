"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { BorderBeam } from "@/registry/fenix-ui/effects/border-beam";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type Billing = "monthly" | "yearly";

type Plan = {
  id: string;
  name: string;
  description: string;
  monthly: number | null;
  yearly: number | null;
  priceLabel?: string;
  cta: { label: string; href: string };
  features: ReadonlyArray<string>;
  featured?: boolean;
};

type PricingProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  plans?: ReadonlyArray<Plan>;
  yearlyNote?: string;
  className?: string;
};

const defaultPlans: ReadonlyArray<Plan> = [
  {
    id: "starter",
    name: "Starter",
    description: "Per chi inizia e vuole ordine subito.",
    monthly: 0,
    yearly: 0,
    cta: { label: "Inizia gratis", href: "#" },
    features: ["Fino a 3 persone", "1.000 ordini al mese", "Report di base", "Supporto via email"],
  },
  {
    id: "pro",
    name: "Pro",
    description: "Per team che crescono e automatizzano.",
    monthly: 24,
    yearly: 19,
    cta: { label: "Prova Pro per 14 giorni", href: "#" },
    features: ["Persone illimitate", "Ordini illimitati", "Automazioni avanzate", "Integrazioni premium", "Supporto in chat in italiano"],
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Per aziende con requisiti specifici.",
    monthly: null,
    yearly: null,
    priceLabel: "Su misura",
    cta: { label: "Parla con le vendite", href: "#" },
    features: ["SSO e SCIM", "Contratto e SLA dedicati", "Dati in regione a scelta", "Account manager"],
  },
];

function Price({ value, label }: { value: number | null; label?: string }) {
  if (value === null || value === 0) return <span className="text-display-sm tracking-tight">{value === 0 ? "Gratis" : label}</span>;
  return (
    <span className="flex items-baseline gap-1">
      <span className="text-display-sm tracking-tight">€</span>
      <span className="relative inline-flex overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={value} className="text-display-sm tabular-nums tracking-tight" initial={{ y: "-60%", opacity: 0, filter: "blur(4px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={{ y: "60%", opacity: 0, filter: "blur(4px)" }} transition={spring.snappy}>
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="text-body-sm text-muted-foreground">/persona al mese</span>
    </span>
  );
}

function Pricing({
  eyebrow = "Prezzi",
  title = "Semplice da scegliere, facile da cambiare",
  description = "Inizia gratis, passa a Pro quando serve. Puoi cambiare piano in qualsiasi momento.",
  plans = defaultPlans,
  yearlyNote = "Risparmi il 20%",
  className,
}: PricingProps) {
  const [billing, setBilling] = useState<Billing>("yearly");
  return (
    <section data-slot="pricing" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-10 flex items-center justify-center gap-3">
          <SegmentedControl value={billing} onValueChange={setBilling} aria-label="Periodo di fatturazione">
            <SegmentedControlItem value="monthly">Mensile</SegmentedControlItem>
            <SegmentedControlItem value="yearly">Annuale</SegmentedControlItem>
          </SegmentedControl>
          <Badge variant="success">{yearlyNote}</Badge>
        </div>
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.id} className={cn("relative flex flex-col gap-6 rounded-3xl border bg-card p-8", plan.featured ? "border-transparent shadow-xl ring-1 ring-primary" : "border-border")}>
              {plan.featured && <BorderBeam duration={7} />}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-title-sm">{plan.name}</h3>
                  {plan.featured && <Badge variant="primary">Il più scelto</Badge>}
                </div>
                <p className="text-body-sm text-muted-foreground">{plan.description}</p>
              </div>
              <Price value={billing === "yearly" ? plan.yearly : plan.monthly} label={plan.priceLabel} />
              <a href={plan.cta.href} className={cn(buttonVariants({ variant: plan.featured ? "primary" : "outline", size: "lg" }), "w-full")}>
                {plan.cta.label}
              </a>
              <ul className="flex flex-col gap-3 border-t border-border pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-body-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </BlockContainer>
    </section>
  );
}

export { Pricing };
