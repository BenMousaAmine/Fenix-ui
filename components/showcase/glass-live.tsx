"use client";

import { useState } from "react";
import { Flame, RotateCcw } from "lucide-react";
import { useRefractionSupport } from "@/registry/fenix-ui/hooks/use-glass-filter";
import { GlassLens } from "@/registry/fenix-ui/effects/glass-lens";
import { GlassScene, type GlassShape } from "@/registry/fenix-ui/effects/glass-scene";
import { LiquidReveal } from "@/registry/fenix-ui/effects/liquid-reveal";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";

const tiles = [
  { title: "Refraction", text: "Light bends at the edge and the content below warps.", color: "bg-fenix-blue-9" },
  { title: "Dispersion", text: "Red and blue split slightly: that is the rainbow edge.", color: "bg-fenix-pink-9" },
  { title: "Highlight", text: "A light from the top left catches the edge.", color: "bg-fenix-orange-9" },
  { title: "Magnification", text: "At the center the lens brings what is below closer.", color: "bg-fenix-teal-9" },
];

const sceneLens: Array<GlassShape> = [{ id: "lens", x: 0.5, y: 0.5, width: 180, height: 180, label: "Lens" }];

export function GlassLenses() {
  const supported = useRefractionSupport();
  const [shapes, setShapes] = useState(sceneLens);
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-body-sm font-medium">On live content</p>
          <Badge variant={supported ? "success" : "warning"} dot>
            {supported ? "Refraction on" : "Frosted only in this browser"}
          </Badge>
        </div>
        <div className="relative h-80 overflow-hidden rounded-3xl border border-border bg-background p-5">
          <div className="grid h-full grid-cols-2 gap-3" aria-hidden="true">
            {tiles.map((tile) => (
              <div key={tile.title} className={`flex flex-col justify-between gap-2 overflow-hidden rounded-2xl p-4 text-white ${tile.color}`}>
                <span className="text-title font-bold leading-none tracking-tight">{tile.title}</span>
                <span className="text-footnote text-white/85">{tile.text}</span>
              </div>
            ))}
          </div>
          <GlassLens initial={{ x: 0.36, y: 0.44 }} size={150} />
        </div>
        <p className="text-footnote text-muted-foreground">It works over any content, but real refraction only happens in Chromium browsers. Elsewhere the lens stays frosted glass.</p>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-body-sm font-medium">Inside a scene, in every browser</p>
        <GlassScene
          shapes={shapes}
          onShapesChange={setShapes}
          wallpaper="type"
          interactive
          optics={{ refraction: 1.7, thickness: 60, bevel: 76, dispersion: 0.35, frost: 0, specular: 0.7, tint: 0.02, saturation: 1.3, zoom: 0.4 }}
          label="Lens in the scene"
          className="h-80 rounded-3xl"
        />
        <p className="text-footnote text-muted-foreground">The scene draws the background itself with WebGL2, so refraction looks the same in Chrome, Safari and Firefox.</p>
      </div>
    </div>
  );
}

export function GlassRevealDemo() {
  const [replay, setReplay] = useState(0);
  return (
    <div className="flex flex-col items-center gap-6 rounded-3xl bg-[oklch(0.2_0.06_270)] px-6 py-14 [background-image:radial-gradient(at_25%_20%,oklch(0.6_0.22_262)_0,transparent_45%),radial-gradient(at_80%_75%,oklch(0.68_0.2_350)_0,transparent_45%)]">
      <LiquidReveal key={replay} replay={replay} size={140}>
        <Flame className="size-14 text-white drop-shadow-[0_2px_8px_rgb(0_0_0/0.35)]" aria-hidden="true" />
        <span className="sr-only">Fenix</span>
      </LiquidReveal>
      <Button variant="glass" onClick={() => setReplay((current) => current + 1)}>
        <RotateCcw />
        Replay
      </Button>
    </div>
  );
}
