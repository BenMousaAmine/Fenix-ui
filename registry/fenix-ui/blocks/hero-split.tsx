import type { ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProductMock } from "@/registry/fenix-ui/blocks/product-mock";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { BorderBeam } from "@/registry/fenix-ui/effects/border-beam";
import { Reveal } from "@/registry/fenix-ui/effects/reveal";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type HeroSplitProps = {
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  bullets?: ReadonlyArray<string>;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  media?: ReactNode;
  className?: string;
};

function HeroSplit({
  eyebrow,
  title = "All of your team's work, in one place",
  description = "Plan, assign and track every task. Fenix connects email, calendar and docs, so nobody has to ask where things stand anymore.",
  bullets = ["Set up in 10 minutes", "Import from Excel and Notion", "Data hosted in the US"],
  primary = { label: "Get started for free", href: "#" },
  secondary = { label: "Talk to us", href: "#" },
  media,
  className,
}: HeroSplitProps) {
  return (
    <section data-slot="hero-split" className={cn("relative isolate overflow-hidden py-20 sm:py-28", className)}>
      <BlockContainer className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col items-start">
          {eyebrow && (
            <Reveal className="mb-4">
              <p className="font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>
            </Reveal>
          )}
          <Reveal delay={0.06}>
            <h1 className="text-balance text-display tracking-tight">{title}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-pretty text-body-lg text-muted-foreground">{description}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <ul className="mt-8 flex flex-col gap-2.5">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2.5 text-body">
                  <span className="flex size-5 items-center justify-center rounded-full bg-success-soft text-success-text">
                    <Check className="size-3" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.24} className="mt-10 flex flex-wrap gap-3">
            <a href={primary.href} className={buttonVariants({ size: "lg" })}>
              {primary.label}
              <ArrowRight />
            </a>
            <a href={secondary.href} className={buttonVariants({ size: "lg", variant: "ghost" })}>
              {secondary.label}
            </a>
          </Reveal>
        </div>
        <Reveal variant="scale" delay={0.1} className="relative">
          <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--fenix-blue-9)_25%,transparent),transparent)] blur-2xl" />
          <div className="relative rounded-[1.25rem] border border-border bg-background/60 p-2 shadow-2xl backdrop-blur">
            {media ?? <ProductMock />}
            <BorderBeam />
          </div>
        </Reveal>
      </BlockContainer>
    </section>
  );
}

export { HeroSplit };
