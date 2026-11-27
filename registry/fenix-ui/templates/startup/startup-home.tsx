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
import { TestimonialsWall } from "@/registry/fenix-ui/blocks/testimonials-wall";
import { plansFor } from "@/registry/fenix-ui/templates/startup/startup-plans";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function StartupHome() {
  const to = useTemplateHref();
  return (
    <>
      <HeroProduct
        title="Ordini, clienti e magazzino in un posto solo"
        description="Orbita collega negozio, corrieri e contabilità. Il team lavora più veloce, i clienti aspettano meno."
        primary={{ label: "Prova gratis per 14 giorni", href: to("/accesso") }}
        secondary={{ label: "Vedi i prezzi", href: to("/prezzi") }}
      />
      <LogoCloud />
      <FeatureGrid />
      <FeatureTabs />
      <HowItWorks />
      <Stats />
      <IntegrationsOrbit />
      <TestimonialsWall />
      <Pricing plans={plansFor(to("/accesso"), to("/contatti"))} />
      <Faq contact={{ label: "Scrivici", href: to("/contatti") }} />
      <Cta primary={{ label: "Inizia gratis", href: to("/accesso") }} secondary={{ label: "Parla con noi", href: to("/contatti") }} />
    </>
  );
}
