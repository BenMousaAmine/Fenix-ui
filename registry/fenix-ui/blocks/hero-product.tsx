import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProductMock } from "@/registry/fenix-ui/blocks/product-mock";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Reveal } from "@/registry/fenix-ui/effects/reveal";
import { ScrollTilt } from "@/registry/fenix-ui/effects/scroll-tilt";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type HeroProductProps = {
  title?: ReactNode;
  description?: ReactNode;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  media?: ReactNode;
  className?: string;
};

function HeroProduct({
  title = "The CRM your team will actually want to open",
  description = "Pipeline, email and notes in one view as fast as a native app. Keyboard shortcuts everywhere, zero useless fields.",
  primary = { label: "Get started for free", href: "#" },
  secondary = { label: "See pricing", href: "#" },
  media,
  className,
}: HeroProductProps) {
  return (
    <section data-slot="hero-product" className={cn("relative isolate overflow-hidden pt-24 sm:pt-32", className)}>
      <div aria-hidden="true" className="absolute inset-x-0 top-1/3 -z-10 h-[40rem] bg-[radial-gradient(45%_50%_at_50%_50%,color-mix(in_oklch,var(--fenix-blue-9)_30%,transparent),transparent)]" />
      <BlockContainer className="flex flex-col items-center text-center">
        <Reveal variant="blur">
          <h1 className="max-w-4xl text-balance text-display-lg tracking-tight">{title}</h1>
        </Reveal>
        <Reveal variant="blur" delay={0.08}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-body-lg text-muted-foreground">{description}</p>
        </Reveal>
        <Reveal variant="blur" delay={0.16} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={primary.href} className={buttonVariants({ size: "lg" })}>
            {primary.label}
            <ArrowRight />
          </a>
          <a href={secondary.href} className={buttonVariants({ size: "lg", variant: "outline" })}>
            {secondary.label}
          </a>
        </Reveal>
      </BlockContainer>
      <BlockContainer className="mt-16 max-w-6xl">
        <ScrollTilt angle={26}>
          <div className="relative rounded-[1.5rem] border border-border bg-background/60 p-2 shadow-2xl backdrop-blur [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]">
            {media ?? <ProductMock variant="table" />}
          </div>
        </ScrollTilt>
      </BlockContainer>
    </section>
  );
}

export { HeroProduct };
