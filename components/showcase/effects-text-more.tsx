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
      <Demo label="draw-text · the outline draws itself">
        <DrawText text="Fenix" className="max-w-sm" />
      </Demo>
      <Demo label="media-text · a background inside the letters" className="flex min-h-48 items-center justify-center rounded-3xl border border-border bg-background p-4">
        <MediaText text="LIGHT" className="max-w-md">
          <div
            data-fenix-motion
            className="size-full [animation:fenix-gradient-pan_6s_linear_infinite]"
            style={{ backgroundImage: "linear-gradient(110deg, oklch(0.62 0.22 262), oklch(0.7 0.21 340), oklch(0.84 0.16 80), oklch(0.72 0.15 190), oklch(0.62 0.22 262))", backgroundSize: "200% 100%" }}
          />
        </MediaText>
      </Demo>
      <Demo label="flip-words · the container follows the word" className="flex min-h-48 items-center justify-center rounded-3xl border border-border p-6 text-center">
        <p className="text-title-lg">
          Build products that are <FlipWords words={["fast", "beautiful", "accessible", "made of glass"]} />
        </p>
      </Demo>
      <Demo label="velocity-marquee · scroll the page" className="flex min-h-48 flex-col justify-center overflow-hidden rounded-3xl border border-border py-6">
        <VelocityMarquee
          rows={[
            <span key="a" className="text-foreground">
              Glass · Springs · Tables · Theme ·
            </span>,
            <span key="b" className="text-muted-foreground">
              Blocks · Screens · Templates · Effects ·
            </span>,
          ]}
        />
      </Demo>
    </div>
  );
}
