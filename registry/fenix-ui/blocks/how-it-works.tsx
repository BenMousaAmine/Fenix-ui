import type { LucideIcon } from "lucide-react";
import { PlugZap, Rocket, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { RevealGroup, RevealItem } from "@/registry/fenix-ui/effects/reveal";

type Step = { icon: LucideIcon; title: string; text: string };

type HowItWorksProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  steps?: ReadonlyArray<Step>;
  className?: string;
};

const defaultSteps: ReadonlyArray<Step> = [
  { icon: UserPlus, title: "Crea il tuo spazio", text: "Registrati con l'email di lavoro e invita il team in un clic." },
  { icon: PlugZap, title: "Collega i tuoi strumenti", text: "Importa clienti e ordini da Excel, Shopify o dal tuo gestionale." },
  { icon: Rocket, title: "Lascia lavorare Fenix", text: "Report, promemoria e automazioni partono da soli dal primo giorno." },
];

function HowItWorks({
  eyebrow = "Come si inizia",
  title = "Operativo in tre passi",
  description = "Nessun consulente, nessuna installazione. La maggior parte dei team è pronta prima di pranzo.",
  steps = defaultSteps,
  className,
}: HowItWorksProps) {
  return (
    <section data-slot="how-it-works" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <RevealGroup stagger={0.12} className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          <div aria-hidden="true" className="absolute left-[16.6%] right-[16.6%] top-6 hidden border-t border-dashed border-border md:block" />
          {steps.map((step, index) => (
            <RevealItem key={step.title} className="relative flex flex-col items-center gap-4 text-center">
              <span className="relative flex size-12 items-center justify-center rounded-2xl border border-border bg-card text-primary shadow-sm">
                <step.icon className="size-5" />
                <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-primary font-mono text-caption text-primary-foreground">{index + 1}</span>
              </span>
              <h3 className="text-title-sm">{step.title}</h3>
              <p className="max-w-xs text-body-sm text-muted-foreground">{step.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </BlockContainer>
    </section>
  );
}

export { HowItWorks };
