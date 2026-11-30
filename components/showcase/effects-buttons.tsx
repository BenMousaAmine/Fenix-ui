"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { ProgressiveBlur } from "@/registry/fenix-ui/effects/progressive-blur";
import { GradientBorderButton, MovingBorderButton, PulseButton, RainbowButton, ShimmerButton } from "@/registry/fenix-ui/effects/special-buttons";
import { toast } from "@/registry/fenix-ui/ui/toast";

const names = ["Orbita", "Pagina", "Lumen", "Nuvola", "Marea", "Onda", "Prisma", "Vetro", "Faro", "Atlante", "Cometa", "Brezza"];

export function EffectsButtons() {
  return (
    <div className="grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-caption text-muted-foreground">special-buttons</span>
        <div className="flex min-h-72 flex-wrap items-center justify-center gap-4 rounded-3xl border border-border p-6">
          <ShimmerButton onClick={() => toast("Shimmer")}>
            <Sparkles />
            Shimmer
          </ShimmerButton>
          <RainbowButton onClick={() => toast("Arcobaleno")}>Inizia gratis</RainbowButton>
          <MovingBorderButton onClick={() => toast("Bordo in movimento")}>Bordo in movimento</MovingBorderButton>
          <PulseButton onClick={() => toast("Impulso")}>Prenota la demo</PulseButton>
          <GradientBorderButton onClick={() => toast("Bordo a gradiente")}>
            Scopri di più
            <ArrowRight />
          </GradientBorderButton>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-mono text-caption text-muted-foreground">progressive-blur · in fondo alla lista</span>
        <div className="relative h-72 overflow-hidden rounded-3xl border border-border">
          <ul className="flex h-full flex-col gap-2 overflow-y-auto p-4 pb-24">
            {names.map((name, index) => (
              <li key={name} className="flex items-center gap-3 rounded-2xl bg-card p-3 ring-1 ring-border">
                <span className="size-10 shrink-0 rounded-xl" style={{ background: `oklch(0.7 0.15 ${(index * 41) % 360})` }} />
                <span className="flex flex-col">
                  <span className="text-body-sm font-medium">{name}</span>
                  <span className="text-caption text-muted-foreground">Cliente dal 2026</span>
                </span>
              </li>
            ))}
          </ul>
          <ProgressiveBlur side="bottom" />
        </div>
      </div>
    </div>
  );
}
