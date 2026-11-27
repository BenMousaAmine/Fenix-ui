"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Aurora } from "@/registry/fenix-ui/effects/aurora";
import { Grain } from "@/registry/fenix-ui/effects/grain";
import { Reveal } from "@/registry/fenix-ui/effects/reveal";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/registry/fenix-ui/ui/dialog";

type HeroVideoProps = {
  src?: string;
  poster?: string;
  fullVideo?: string;
  title?: ReactNode;
  description?: ReactNode;
  primary?: { label: string; href: string };
  watchLabel?: string;
  className?: string;
};

function HeroVideo({
  src,
  poster,
  fullVideo,
  title = "Le tue vendite, raccontate in tempo reale",
  description = "Guarda cosa succede nel negozio mentre succede: ordini, resi e scorte si aggiornano da soli su ogni dispositivo.",
  primary = { label: "Richiedi l'accesso", href: "#" },
  watchLabel = "Guarda il video",
  className,
}: HeroVideoProps) {
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (reduce) element.pause();
    else void element.play().catch(() => element.pause());
  }, [reduce]);

  return (
    <section data-slot="hero-video" className={cn("relative isolate flex min-h-[44rem] items-end overflow-hidden bg-fenix-black pb-20 pt-40 text-fenix-white", className)}>
      {src ? (
        <video ref={video} aria-hidden="true" className="absolute inset-0 -z-20 size-full object-cover" src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" />
      ) : (
        <Aurora className="absolute inset-0 -z-20 bg-fenix-black" colors={["#2b6bff", "#7c5cff", "#22b8cf", "#f06595"]} />
      )}
      <Grain className="-z-10" opacity={0.12} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(0_0_0/0.85),rgb(0_0_0/0.35)_55%,rgb(0_0_0/0.1))]" />
      <BlockContainer className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <Reveal>
            <h1 className="text-balance text-display-lg tracking-tight">{title}</h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-xl text-pretty text-body-lg text-white/75">{description}</p>
          </Reveal>
        </div>
        <Reveal delay={0.16} className="flex flex-wrap gap-3">
          <a href={primary.href} className={cn(buttonVariants({ size: "lg" }), "bg-white text-black hover:bg-white/90")}>
            {primary.label}
            <ArrowRight />
          </a>
          {(fullVideo ?? src) && (
            <Dialog>
              <DialogTrigger className={cn(buttonVariants({ size: "lg", variant: "ghost" }), "text-white hover:bg-white/10")}>
                <Play className="fill-current" />
                {watchLabel}
              </DialogTrigger>
              <DialogContent className="max-w-4xl overflow-hidden p-0">
                <DialogTitle className="sr-only">{watchLabel}</DialogTitle>
                <DialogDescription className="sr-only">Video di presentazione del prodotto</DialogDescription>
                <video className="aspect-video w-full bg-black" src={fullVideo ?? src} poster={poster} controls autoPlay playsInline />
              </DialogContent>
            </Dialog>
          )}
        </Reveal>
      </BlockContainer>
    </section>
  );
}

export { HeroVideo };
