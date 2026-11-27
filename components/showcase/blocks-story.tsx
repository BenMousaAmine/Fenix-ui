"use client";

import { About } from "@/registry/fenix-ui/blocks/about";
import { BentoGrid } from "@/registry/fenix-ui/blocks/bento-grid";
import { CaseStudies } from "@/registry/fenix-ui/blocks/case-studies";
import { CodeSection } from "@/registry/fenix-ui/blocks/code-section";
import { Community } from "@/registry/fenix-ui/blocks/community";
import { Comparison } from "@/registry/fenix-ui/blocks/comparison";
import { ContentSection } from "@/registry/fenix-ui/blocks/content-section";
import { EventSchedule } from "@/registry/fenix-ui/blocks/event-schedule";
import { Experience } from "@/registry/fenix-ui/blocks/experience";
import { FeatureGrid } from "@/registry/fenix-ui/blocks/feature-grid";
import { FeatureTabs } from "@/registry/fenix-ui/blocks/feature-tabs";
import { HowItWorks } from "@/registry/fenix-ui/blocks/how-it-works";
import { InstallCommand } from "@/registry/fenix-ui/blocks/install-command";
import { IntegrationsOrbit } from "@/registry/fenix-ui/blocks/integrations-orbit";
import { Press } from "@/registry/fenix-ui/blocks/press";
import { PricingCalculator } from "@/registry/fenix-ui/blocks/pricing-calculator";
import { Resources } from "@/registry/fenix-ui/blocks/resources";
import { Roadmap } from "@/registry/fenix-ui/blocks/roadmap";
import { ScrollFeatures } from "@/registry/fenix-ui/blocks/scroll-features";
import { Security } from "@/registry/fenix-ui/blocks/security";
import { Services } from "@/registry/fenix-ui/blocks/services";
import { Stats } from "@/registry/fenix-ui/blocks/stats";
import { UseCases } from "@/registry/fenix-ui/blocks/use-cases";
import { BlockFrame } from "@/components/showcase/blocks-frame";

const blocks = [
  { name: "feature-grid", title: "Griglia di funzioni", node: <FeatureGrid /> },
  { name: "bento-grid", title: "Bento grid", node: <BentoGrid /> },
  { name: "feature-tabs", title: "Tab di funzioni", node: <FeatureTabs /> },
  { name: "scroll-features", title: "Storia allo scroll", node: <ScrollFeatures /> },
  { name: "stats", title: "Statistiche", node: <Stats /> },
  { name: "how-it-works", title: "Come funziona", node: <HowItWorks /> },
  { name: "integrations-orbit", title: "Integrazioni in orbita", node: <IntegrationsOrbit /> },
  { name: "comparison", title: "Confronto", node: <Comparison /> },
  { name: "install-command", title: "Comando di installazione", node: <InstallCommand /> },
  { name: "pricing-calculator", title: "Calcolatore di prezzo", node: <PricingCalculator /> },
  { name: "roadmap", title: "Roadmap pubblica", node: <Roadmap /> },
  { name: "press", title: "Premi e stampa", node: <Press /> },
  { name: "content-section", title: "Sezione di contenuto", node: <ContentSection /> },
  { name: "about", title: "Chi siamo", node: <About /> },
  { name: "case-studies", title: "Casi studio", node: <CaseStudies /> },
  { name: "services", title: "Servizi", node: <Services /> },
  { name: "use-cases", title: "Casi d'uso per settore", node: <UseCases /> },
  { name: "code-section", title: "Sezione codice", node: <CodeSection /> },
  { name: "community", title: "Community", node: <Community /> },
  { name: "security", title: "Sicurezza e compliance", node: <Security /> },
  { name: "resources", title: "Risorse", node: <Resources /> },
  { name: "experience", title: "Esperienza", node: <Experience /> },
  { name: "event-schedule", title: "Programma evento", node: <EventSchedule /> },
] as const;

export function BlocksStory() {
  return (
    <div>
      {blocks.map((block) => (
        <BlockFrame key={block.name} name={block.name} title={block.title}>
          {block.node}
        </BlockFrame>
      ))}
    </div>
  );
}
