import type { LucideIcon } from "lucide-react";
import { Bell, Bolt, Globe, KeyRound, LineChart, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { RevealGroup, RevealItem } from "@/registry/fenix-ui/effects/reveal";

type Feature = { icon: LucideIcon; title: string; text: string };

type FeatureGridProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  features?: ReadonlyArray<Feature>;
  className?: string;
};

const defaultFeatures: ReadonlyArray<Feature> = [
  { icon: Bolt, title: "Veloce per davvero", text: "Ogni schermata si apre in meno di 100 ms, anche con milioni di righe." },
  { icon: Workflow, title: "Automazioni", text: "Regole se-allora che spostano, assegnano e notificano al posto tuo." },
  { icon: LineChart, title: "Report pronti", text: "Grafici che si aggiornano da soli e si condividono con un link." },
  { icon: Bell, title: "Avvisi intelligenti", text: "Ti scriviamo solo quando qualcosa richiede davvero la tua attenzione." },
  { icon: KeyRound, title: "Accesso sicuro", text: "SSO, ruoli granulari e registro di ogni azione fatta nel workspace." },
  { icon: Globe, title: "Ovunque tu sia", text: "App per web, iOS e Android sempre sincronizzate, anche offline." },
];

function FeatureGrid({
  eyebrow = "Funzioni",
  title = "Tutto quello che serve, niente di superfluo",
  description = "Sei strumenti pensati per lavorare insieme, così non devi incollare tra loro dieci app diverse.",
  features = defaultFeatures,
  className,
}: FeatureGridProps) {
  return (
    <section data-slot="feature-grid" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <RevealGroup className="mt-16 grid overflow-hidden rounded-3xl border border-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <RevealItem key={feature.title} className="group/feature -mb-px -mr-px flex flex-col gap-3 border-b border-r border-border bg-card p-8 transition-colors duration-200 hover:bg-accent/40">
              <span className="flex size-10 items-center justify-center rounded-xl bg-fenix-blue-3 text-fenix-blue-11 transition-transform duration-[var(--fenix-duration-snappy)] ease-spring group-hover/feature:-translate-y-0.5 group-hover/feature:scale-105 motion-reduce:transform-none">
                <feature.icon className="size-5" />
              </span>
              <h3 className="mt-2 text-title-sm">{feature.title}</h3>
              <p className="text-body-sm text-muted-foreground">{feature.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </BlockContainer>
    </section>
  );
}

export { FeatureGrid };
