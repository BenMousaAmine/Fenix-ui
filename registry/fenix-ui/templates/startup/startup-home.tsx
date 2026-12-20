"use client";

import { Cta } from "@/registry/fenix-ui/blocks/cta";
import { Faq } from "@/registry/fenix-ui/blocks/faq";
import { FeatureGrid } from "@/registry/fenix-ui/blocks/feature-grid";
import { FeatureTabs } from "@/registry/fenix-ui/blocks/feature-tabs";
import { HeroProduct } from "@/registry/fenix-ui/blocks/hero-product";
import { HowItWorks } from "@/registry/fenix-ui/blocks/how-it-works";
import { IntegrationsOrbit } from "@/registry/fenix-ui/blocks/integrations-orbit";
import { LogoCloud } from "@/registry/fenix-ui/blocks/logo-cloud";
import { Pricing } from "@/registry/fenix-ui/blocks/pricing";
import { Stats } from "@/registry/fenix-ui/blocks/stats";
import { demoTestimonials } from "@/registry/fenix-ui/blocks/testimonial-card";
import { TestimonialsWall } from "@/registry/fenix-ui/blocks/testimonials-wall";
import { plansFor } from "@/registry/fenix-ui/templates/startup/startup-plans";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function StartupHome() {
  const to = useTemplateHref();
  return (
    <>
      <HeroProduct
        title="Orders, customers and inventory in one place"
        description="Orbit connects your store, carriers and accounting. Your team works faster and customers wait less."
        primary={{ label: "Try free for 14 days", href: to("/login") }}
        secondary={{ label: "See pricing", href: to("/pricing") }}
      />
      <LogoCloud />
      <FeatureGrid />
      <FeatureTabs />
      <HowItWorks />
      <Stats
        stats={[
          { value: 4200, label: "orders handled each day" },
          { value: 12, label: "carriers connected" },
          { value: 3, label: "minutes to set up a store" },
          { value: 38, label: "countries shipped to" },
        ]}
      />
      <IntegrationsOrbit />
      <TestimonialsWall testimonials={demoTestimonials} />
      <Pricing plans={plansFor(to("/login"), to("/contact"))} />
      <Faq contact={{ label: "Message us", href: to("/contact") }} />
      <Cta primary={{ label: "Get started for free", href: to("/login") }} secondary={{ label: "Talk to us", href: to("/contact") }} />
    </>
  );
}
