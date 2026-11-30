"use client";

import type { ReactNode } from "react";
import { DrawText } from "@/registry/fenix-ui/effects/draw-text";
import { FlipWords } from "@/registry/fenix-ui/effects/flip-words";
import { MediaText } from "@/registry/fenix-ui/effects/media-text";
import { VelocityMarquee } from "@/registry/fenix-ui/effects/velocity-marquee";

function Demo({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-caption text-muted-foreground">{label}</span>
      <div className={className ?? "flex min-h-48 items-center justify-center rounded-3xl border border-border p-6"}>{children}</div>
    </div>
  );
}

export function EffectsTextMore() {
  return (
    <div className="grid gap-6 md:grid-cols-2 [&>*]:min-w-0">
      <Demo label="draw-text · il contorno si disegna">
        <DrawText text="Fenix" className="max-w-sm" />
      </Demo>
      <Demo label="media-text · uno sfondo dentro le lettere" className="flex min-h-48 items-center justify-center rounded-3xl border border-border bg-background p-4">
        <MediaText text="LUCE" className="max-w-md">
          <div
            data-fenix-motion
            className="size-full [animation:fenix-gradient-pan_6s_linear_infinite]"
            style={{ backgroundImage: "linear-gradient(110deg, oklch(0.62 0.22 262), oklch(0.7 0.21 340), oklch(0.84 0.16 80), oklch(0.72 0.15 190), oklch(0.62 0.22 262))", backgroundSize: "200% 100%" }}
          />
        </MediaText>
      </Demo>
      <Demo label="flip-words · il contenitore segue la parola" className="flex min-h-48 items-center justify-center rounded-3xl border border-border p-6 text-center">
        <p className="text-title-lg">
          Costruisci prodotti <FlipWords words={["veloci", "belli", "accessibili", "in vetro"]} />
        </p>
      </Demo>
      <Demo label="velocity-marquee · scorri la pagina" className="flex min-h-48 flex-col justify-center overflow-hidden rounded-3xl border border-border py-6">
        <VelocityMarquee
          rows={[
            <span key="a" className="text-foreground">
              Vetro · Molle · Tabelle · Tema ·
            </span>,
            <span key="b" className="text-muted-foreground">
              Blocchi · Schermate · Modelli · Effetti ·
            </span>,
          ]}
        />
      </Demo>
    </div>
  );
}
