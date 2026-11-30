"use client";

import { Cta } from "@/registry/fenix-ui/blocks/cta";
import { Faq } from "@/registry/fenix-ui/blocks/faq";
import { Pricing } from "@/registry/fenix-ui/blocks/pricing";
import { PricingCalculator } from "@/registry/fenix-ui/blocks/pricing-calculator";
import { PricingTable } from "@/registry/fenix-ui/blocks/pricing-table";
import { TrustStrip } from "@/registry/fenix-ui/blocks/trust-strip";
import { plansFor } from "@/registry/fenix-ui/templates/startup/startup-plans";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function StartupPricing() {
  const to = useTemplateHref();
  return (
    <>
      <Pricing eyebrow="Pricing" title="A plan for every stage" description="Try Pro free for 14 days. No card required." plans={plansFor(to("/login"), to("/contact"))} />
      <TrustStrip />
      <PricingTable />
      <PricingCalculator />
      <Faq
        eyebrow="Billing"
        title="Pricing questions"
        items={[
          { question: "Can I change plans anytime?", answer: "Yes. You upgrade right away and only pay the difference for the remaining days." },
          { question: "Do you send invoices?", answer: "Yes. Every payment comes with an invoice that includes your company name and tax ID." },
          { question: "Are there discounts for nonprofits and schools?", answer: "50% off every plan. Message us from the contact page." },
          { question: "What happens if I go over the limits?", answer: "We let you know first. No sudden lockouts and no hidden fees." },
        ]}
        contact={{ label: "Talk to sales", href: to("/contact") }}
      />
      <Cta primary={{ label: "Get started for free", href: to("/login") }} secondary={{ label: "Book a demo", href: to("/contact") }} />
    </>
  );
}
