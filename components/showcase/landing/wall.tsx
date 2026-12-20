"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { LookBar } from "@/components/showcase/look/look-bar";
import { useLook } from "@/components/showcase/look/look-provider";
import { inkHue } from "@/components/showcase/look/looks";
import { CopyButton } from "@/components/showcase/copy";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { WallPieces } from "@/components/showcase/landing/wall-pieces";
import { commands } from "@/components/showcase/site-links";

function usePauseOffscreen() {
  const ref = useRef<HTMLElement>(null);
  const { holdTour, offerTour } = useLook();

  useEffect(() => offerTour(), [offerTour]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => holdTour(!entry?.isIntersecting), { threshold: 0.5 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      holdTour(true);
    };
  }, [holdTour]);

  return ref;
}

function Claim({ components, blocks }: { components: number; blocks: number }) {
  const { holdTour } = useLook();
  return (
    <div className="flex flex-col items-start">
      <h1 className="whitespace-nowrap text-[clamp(2.5rem,5.6cqw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
        Components
        <br />
        that look
        <br />
        like yours.
      </h1>
      <p className="mt-5 min-h-[4lh] sm:min-h-[3lh] max-w-[34rem] text-pretty text-body-lg">
        Fenix UI is a React library: {components} components, {blocks} blocks, effects and glass. Pick a look and this whole site wears it. Your app can do the same.
      </p>
      <div className="mt-6 flex flex-wrap gap-2" onPointerEnter={() => holdTour(true)} onPointerLeave={() => holdTour(false)}>
        <CopyButton size="lg" text={commands.registry} label="Copy install command" note="It connects Fenix to a project that uses shadcn. Then add any piece by name." />
        <Link href="/docs/installation" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Read the guide
        </Link>
      </div>
    </div>
  );
}

export function Wall({ components, blocks }: { components: number; blocks: number }) {
  const ref = usePauseOffscreen();
  const { look, settings, holdTour, stopTour } = useLook();
  return (
    <section ref={ref} aria-label="Introduction" className="relative overflow-clip border-b border-border" style={{ background: `var(--lg-wallpaper-${look.wallpaper})` }}>
      <div className="grid gap-8 lg:h-[max(38rem,calc(100dvh-3.5rem-1px))] lg:grid-cols-[minmax(0,32.5rem)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-6">
        <div className="flex min-h-0 min-w-0 flex-col justify-between gap-8 px-[var(--fenix-gutter)] pt-10 lg:pb-6 lg:pr-0 lg:pt-14">
          <Claim components={components} blocks={blocks} />
          <LookBar />
        </div>
        <div role="group" aria-label="Live pieces, try them" onPointerEnter={() => holdTour(true)} onPointerLeave={() => holdTour(false)} onPointerDown={stopTour} className="min-h-0 min-w-0 max-lg:h-[34rem] max-lg:overflow-x-auto max-lg:overflow-y-clip max-lg:px-[var(--fenix-gutter)] max-lg:[scrollbar-width:none]">
          <WallPieces hue={settings.primary?.h ?? inkHue} />
        </div>
      </div>
    </section>
  );
}
