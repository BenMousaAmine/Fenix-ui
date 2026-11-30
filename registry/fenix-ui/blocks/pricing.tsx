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
    description: "For getting started and organized from day one.",
    monthly: 0,
    yearly: 0,
    cta: { label: "Get started for free", href: "#" },
    features: ["Up to 3 people", "1,000 orders per month", "Basic reports", "Email support"],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For teams that grow and automate.",
    monthly: 24,
    yearly: 19,
    cta: { label: "Try Pro for 14 days", href: "#" },
    features: ["Unlimited people", "Unlimited orders", "Advanced automations", "Premium integrations", "Live chat support"],
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For companies with specific requirements.",
    monthly: null,
    yearly: null,
    priceLabel: "Custom",
    cta: { label: "Talk to sales", href: "#" },
    features: ["SSO and SCIM", "Dedicated contract and SLA", "Data residency of your choice", "Account manager"],
  },
];

function Price({ value, label }: { value: number | null; label?: string }) {
  if (value === null || value === 0) return <span className="text-display-sm tracking-tight">{value === 0 ? "Free" : label}</span>;
  return (
    <span className="flex items-baseline gap-1">
      <span className="text-display-sm tracking-tight">$</span>
      <span className="relative inline-flex overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={value} className="text-display-sm tabular-nums tracking-tight" initial={{ y: "-60%", opacity: 0, filter: "blur(4px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={{ y: "60%", opacity: 0, filter: "blur(4px)" }} transition={spring.snappy}>
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="text-body-sm text-muted-foreground">/seat per month</span>
    </span>
  );
}

function Pricing({
  eyebrow = "Pricing",
  title = "Simple to choose, easy to change",
  description = "Start for free, move to Pro when you need it. You can change plans at any time.",
  plans = defaultPlans,
  yearlyNote = "Save 20%",
  className,
}: PricingProps) {
  const [billing, setBilling] = useState<Billing>("yearly");
  return (
    <section data-slot="pricing" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-10 flex items-center justify-center gap-3">
          <SegmentedControl value={billing} onValueChange={setBilling} aria-label="Billing period">
            <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
            <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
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
                  {plan.featured && <Badge variant="primary">Most popular</Badge>}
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
