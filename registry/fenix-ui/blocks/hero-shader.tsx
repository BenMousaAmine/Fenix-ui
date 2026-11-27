import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Reveal } from "@/registry/fenix-ui/effects/reveal";
import { ShaderBackground } from "@/registry/fenix-ui/effects/shader-background";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type HeroShaderProps = {
  title?: ReactNode;
  description?: ReactNode;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  stats?: ReadonlyArray<{ value: string; label: string }>;
  colors?: string[];
  shader?: "mesh" | "grain-wave" | "grain-blob" | "grain-sphere";
  className?: string;
};

function HeroShader({
  title = "Infrastruttura che si scala da sola",
  description = "Distribuisci in 40 regioni con un comando. Fenix bilancia il traffico, ripara i nodi e ti mostra ogni richiesta in tempo reale.",
  primary = { label: "Distribuisci ora", href: "#" },
  secondary = { label: "Leggi la documentazione", href: "#" },
  stats = [
    { value: "99,99%", label: "uptime garantito" },
    { value: "40", label: "regioni nel mondo" },
    { value: "12 ms", label: "latenza media" },
  ],
  colors = ["#2b6bff", "#7c5cff", "#0b1020", "#22b8cf"],
  shader = "mesh",
  className,
}: HeroShaderProps) {
  return (
    <ShaderBackground data-slot="hero-shader" shader={shader} colors={colors} background="#05060d" className={cn("flex min-h-[44rem] items-center py-28 text-fenix-white", className)}>
      <div aria-hidden="true" className="absolute inset-0 -z-[5] bg-[radial-gradient(ellipse_at_center,transparent,rgb(0_0_0/0.55))]" />
      <BlockContainer className="flex flex-col items-center text-center">
        <Reveal variant="blur">
          <h1 className="max-w-4xl text-balance text-display-lg tracking-tight">{title}</h1>
        </Reveal>
        <Reveal variant="blur" delay={0.08}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-body-lg text-white/75">{description}</p>
        </Reveal>
        <Reveal variant="blur" delay={0.16} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={primary.href} className={cn(buttonVariants({ size: "lg" }), "bg-white text-black hover:bg-white/90")}>
            {primary.label}
            <ArrowRight />
          </a>
          <a href={secondary.href} data-material="liquid-regular" className={cn(buttonVariants({ size: "lg", variant: "glass" }), "border-solid text-white")}>
            {secondary.label}
          </a>
        </Reveal>
        <Reveal delay={0.24} className="mt-16 w-full max-w-3xl">
          <dl data-material="liquid-clear" className="grid grid-cols-3 divide-x divide-white/15 rounded-3xl border-solid px-2 py-5">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 px-2">
                <dt className="order-2 text-footnote text-white/65">{stat.label}</dt>
                <dd className="order-1 text-title tabular-nums sm:text-title-lg">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </BlockContainer>
    </ShaderBackground>
  );
}

export { HeroShader };
