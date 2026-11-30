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
  { icon: UserPlus, title: "Create your workspace", text: "Sign up with your work email and invite your team in one click." },
  { icon: PlugZap, title: "Connect your tools", text: "Import customers and orders from Excel, Shopify or your ERP." },
  { icon: Rocket, title: "Let Fenix do the work", text: "Reports, reminders and automations run on their own from day one." },
];

function HowItWorks({
  eyebrow = "Getting started",
  title = "Up and running in three steps",
  description = "No consultants, no installation. Most teams are ready before lunch.",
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
