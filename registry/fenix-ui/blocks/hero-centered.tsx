import type { ReactNode } from "react";
import { ArrowRight, Play, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { GradientText } from "@/registry/fenix-ui/effects/gradient-text";
import { Pattern } from "@/registry/fenix-ui/effects/pattern";
import { Reveal } from "@/registry/fenix-ui/effects/reveal";
import { Avatar, AvatarFallback, AvatarGroup } from "@/registry/fenix-ui/ui/avatar";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type Action = { label: string; href: string };

type HeroCenteredProps = {
  announcement?: { label: string; href: string };
  title?: ReactNode;
  description?: ReactNode;
  primary?: Action;
  secondary?: Action;
  proof?: { rating: string; text: string; initials: ReadonlyArray<string> };
  className?: string;
};

const hues = [262, 200, 320, 160, 30];

function HeroCentered({
  announcement = { label: "New: automatic reports every Monday", href: "#" },
  title = (
    <>
      The back office that works <GradientText>while you sleep</GradientText>
    </>
  ),
  description = "Orders, customers and payments on a single screen. Fenix prepares your reports, alerts you when something changes and frees your team from repetitive work.",
  primary = { label: "Try free for 14 days", href: "#" },
  secondary = { label: "Watch the demo", href: "#" },
  proof = { rating: "4.9 out of 5", text: "from over 2,000 teams", initials: ["EC", "LM", "AS", "FB", "CT"] },
  className,
}: HeroCenteredProps) {
  return (
    <section data-slot="hero-centered" className={cn("relative isolate overflow-hidden py-24 sm:py-32", className)}>
      <Pattern variant="grid" size={48} fade="radial" className="-z-10 opacity-60" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(50%_60%_at_50%_0%,color-mix(in_oklch,var(--fenix-blue-9)_22%,transparent),transparent)]" />
      <BlockContainer className="flex flex-col items-center text-center">
        <Reveal variant="blur">
          <a href={announcement.href} className="group/announce inline-flex items-center gap-2 rounded-full border border-border bg-card/80 py-1 pl-1 pr-3 text-footnote shadow-xs backdrop-blur transition-colors hover:bg-accent">
            <span className="rounded-full bg-primary px-2 py-0.5 text-caption font-medium text-primary-foreground">New</span>
            {announcement.label}
            <ArrowRight className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover/announce:translate-x-0.5" />
          </a>
        </Reveal>
        <Reveal variant="blur" delay={0.08}>
          <h1 className="mt-8 max-w-4xl text-balance text-display-lg tracking-tight">{title}</h1>
        </Reveal>
        <Reveal variant="blur" delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-body-lg text-muted-foreground">{description}</p>
        </Reveal>
        <Reveal variant="blur" delay={0.24} className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <a href={primary.href} className={cn(buttonVariants({ size: "lg" }), "group/primary")}>
            {primary.label}
            <ArrowRight className="transition-transform duration-150 group-hover/primary:translate-x-0.5" />
          </a>
          <a href={secondary.href} className={buttonVariants({ size: "lg", variant: "outline" })}>
            <Play />
            {secondary.label}
          </a>
        </Reveal>
        <Reveal delay={0.32} className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <AvatarGroup>
            {proof.initials.map((initials, index) => (
              <Avatar key={initials} size="sm" className="ring-2 ring-background">
                <AvatarFallback className="text-white" style={{ background: `oklch(0.6 0.16 ${hues[index % hues.length]})` }}>
                  {initials}
                </AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
          <div className="flex flex-col items-center gap-0.5 sm:items-start">
            <span className="flex gap-0.5 text-fenix-amber-9" aria-label={proof.rating}>
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} aria-hidden="true" className="size-3.5 fill-current" />
              ))}
            </span>
            <span className="text-footnote text-muted-foreground">
              <strong className="font-medium text-foreground">{proof.rating}</strong> {proof.text}
            </span>
          </div>
        </Reveal>
      </BlockContainer>
    </section>
  );
}

export { HeroCentered };
