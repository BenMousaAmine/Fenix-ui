import type { CSSProperties } from "react";
import { ArrowRight, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { demoBrands, type DemoBrand } from "@/registry/fenix-ui/blocks/demo-logos";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type IntegrationsOrbitProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  cta?: { label: string; href: string };
  brands?: ReadonlyArray<DemoBrand>;
  className?: string;
};

function Ring({ brands, radius, duration, reverse = false }: { brands: ReadonlyArray<DemoBrand>; radius: number; duration: number; reverse?: boolean }) {
  const spin = { animation: `fenix-spin ${duration}s linear infinite${reverse ? " reverse" : ""}` } satisfies CSSProperties;
  const counter = { animation: `fenix-spin ${duration}s linear infinite${reverse ? "" : " reverse"}` } satisfies CSSProperties;
  return (
    <div aria-hidden="true" data-fenix-motion className="absolute left-1/2 top-1/2 rounded-full border border-border" style={{ width: radius * 2, height: radius * 2, marginLeft: -radius, marginTop: -radius, ...spin }}>
      {brands.map((brand, index) => {
        const angle = (index / brands.length) * Math.PI * 2;
        return (
          <span key={brand.name} className="absolute" style={{ left: Math.round(radius + Math.cos(angle) * radius - 24), top: Math.round(radius + Math.sin(angle) * radius - 24) }}>
            <span data-fenix-motion className="flex size-12 items-center justify-center rounded-2xl border border-border bg-card text-foreground shadow-sm" style={counter}>
              <svg viewBox="0 0 24 24" className="size-6 fill-current">
                {brand.mark}
              </svg>
            </span>
          </span>
        );
      })}
    </div>
  );
}

function IntegrationsOrbit({
  eyebrow = "Integrazioni",
  title = "Si collega agli strumenti che usi già",
  description = "Oltre 80 integrazioni native, più API aperte e webhook per tutto il resto. I dati restano sincronizzati nei due sensi.",
  cta = { label: "Vedi tutte le integrazioni", href: "#" },
  brands = demoBrands,
  className,
}: IntegrationsOrbitProps) {
  return (
    <section data-slot="integrations-orbit" className={cn("overflow-hidden py-20 sm:py-28", className)}>
      <BlockContainer className="grid items-center gap-12 lg:grid-cols-2">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="start">
          <a href={cta.href} className={buttonVariants({ variant: "outline", size: "lg" })}>
            {cta.label}
            <ArrowRight />
          </a>
        </SectionHeading>
        <div className="relative mx-auto aspect-square w-full max-w-[30rem] scale-[0.8] sm:scale-100" role="img" aria-label={`Integrazioni con ${brands.map((brand) => brand.name).join(", ")}`}>
          <div aria-hidden="true" className="absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--fenix-blue-9)_22%,transparent),transparent)]" />
          <Ring brands={brands.slice(0, 4)} radius={110} duration={40} />
          <Ring brands={brands.slice(4, 10)} radius={210} duration={60} reverse />
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-glow">
            <Zap className="size-9" />
          </span>
        </div>
      </BlockContainer>
    </section>
  );
}

export { IntegrationsOrbit };
