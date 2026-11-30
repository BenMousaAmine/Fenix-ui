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
  { title: "Rifrazione", text: "La luce si piega sul bordo e il contenuto sotto si deforma.", color: "bg-fenix-blue-9" },
  { title: "Dispersione", text: "Rosso e blu si separano appena: è il bordo arcobaleno.", color: "bg-fenix-pink-9" },
  { title: "Riflesso", text: "Una luce dall'alto a sinistra accende il bordo.", color: "bg-fenix-orange-9" },
  { title: "Ingrandimento", text: "Al centro la lente avvicina quello che c'è sotto.", color: "bg-fenix-teal-9" },
];

const sceneLens: Array<GlassShape> = [{ id: "lente", x: 0.5, y: 0.5, width: 180, height: 180, label: "Lente" }];

export function GlassLenses() {
  const supported = useRefractionSupport();
  const [shapes, setShapes] = useState(sceneLens);
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-body-sm font-medium">Sui contenuti dal vivo</p>
          <Badge variant={supported ? "success" : "warning"} dot>
            {supported ? "Rifrazione attiva" : "Solo smerigliato in questo browser"}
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
        <p className="text-footnote text-muted-foreground">Funziona sopra qualunque contenuto, ma la rifrazione vera c&apos;è solo nei browser Chromium. Altrove la lente resta di vetro smerigliato.</p>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-body-sm font-medium">Dentro una scena, in tutti i browser</p>
        <GlassScene
          shapes={shapes}
          onShapesChange={setShapes}
          wallpaper="type"
          interactive
          optics={{ refraction: 1.7, thickness: 60, bevel: 76, dispersion: 0.35, frost: 0, specular: 0.7, tint: 0.02, saturation: 1.3, zoom: 0.4 }}
          label="Lente nella scena"
          className="h-80 rounded-3xl"
        />
        <p className="text-footnote text-muted-foreground">La scena disegna lei lo sfondo con WebGL2, quindi la rifrazione è uguale in Chrome, Safari e Firefox.</p>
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
        Rivedi
      </Button>
    </div>
  );
}
