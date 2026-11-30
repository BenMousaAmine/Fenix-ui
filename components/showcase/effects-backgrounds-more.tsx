"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BackgroundBeams } from "@/registry/fenix-ui/effects/background-beams";
import { DotReveal } from "@/registry/fenix-ui/effects/dot-reveal";
import { FlickeringGrid } from "@/registry/fenix-ui/effects/flickering-grid";
import { InteractiveGrid } from "@/registry/fenix-ui/effects/interactive-grid";
import { LightRays } from "@/registry/fenix-ui/effects/light-rays";
import { ShaderBackground, type ShaderKind } from "@/registry/fenix-ui/effects/shader-background";
import { Spotlight } from "@/registry/fenix-ui/effects/spotlight";
import { Starfield } from "@/registry/fenix-ui/effects/starfield";
import { Vortex } from "@/registry/fenix-ui/effects/vortex";
import { WarpTunnel } from "@/registry/fenix-ui/effects/warp-tunnel";
import { WavyLines } from "@/registry/fenix-ui/effects/wavy-lines";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";

function Frame({ label, className, children, wide = false }: { label: string; className?: string; children?: ReactNode; wide?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-2", wide && "lg:col-span-2")}>
      <span className="font-mono text-caption text-muted-foreground">{label}</span>
      <div className={cn("relative isolate flex h-60 items-center justify-center overflow-hidden rounded-3xl border border-border", className)}>{children}</div>
    </div>
  );
}

const shaders: Array<{ value: ShaderKind; label: string; colors: Array<string>; background: string }> = [
  { value: "warp", label: "Warp", colors: ["#1b2a6b", "#4b6bff", "#ff7ac6", "#ffd27a"], background: "#0b1020" },
  { value: "swirl", label: "Swirl", colors: ["#2b6bff", "#ff5fa2", "#ffd166"], background: "#0b1020" },
  { value: "metaballs", label: "Metaballs", colors: ["#6b8cff", "#ff7ac6", "#7ee7c7"], background: "#0b1020" },
  { value: "god-rays", label: "God rays", colors: ["#6b8cff66", "#ff7ac666", "#ffffff40"], background: "#05070d" },
  { value: "liquid-metal", label: "Liquid metal", colors: ["#a7b4ff"], background: "#0b1020" },
  { value: "smoke-ring", label: "Smoke ring", colors: ["#6b8cff", "#c86bff", "#ff7ac6"], background: "#05070d" },
  { value: "voronoi", label: "Voronoi", colors: ["#2b6bff", "#7c5cff", "#22b8cf", "#f06595"], background: "#05070d" },
  { value: "waves", label: "Waves", colors: ["#6b8cff"], background: "#0b1020" },
  { value: "neuro-noise", label: "Neuro noise", colors: ["#4b6bff", "#ffffff", "#7ee7c7"], background: "#05070d" },
  { value: "water", label: "Water", colors: ["#2b6bff"], background: "#0d3b66" },
];

function ShaderGallery() {
  const [kind, setKind] = useState<ShaderKind>("warp");
  const current = shaders.find((item) => item.value === kind) ?? shaders[0];
  return (
    <div className="flex flex-col gap-2 lg:col-span-2">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-caption text-muted-foreground">shader-background · 10 nuovi stili</span>
        <Select items={shaders.map((item) => ({ value: item.value, label: item.label }))} value={kind} onValueChange={(value) => setKind(value as ShaderKind)}>
          <SelectTrigger size="sm" aria-label="Stile dello shader" className="min-w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {shaders.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="relative isolate flex h-60 items-center justify-center overflow-hidden rounded-3xl text-white">
        {current && <ShaderBackground key={current.value} shader={current.value} colors={current.colors} background={current.background} className="absolute inset-0" />}
        <span className="relative text-title-sm drop-shadow">{current?.label}</span>
      </div>
    </div>
  );
}

export function EffectsBackgroundsMore() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
      <Frame label="background-beams · con esplosione" className="border-transparent bg-[oklch(0.16_0.02_262)] text-white">
        <BackgroundBeams />
        <span className="relative text-title-sm">Fasci che cadono</span>
      </Frame>
      <Frame label="wavy-lines" className="border-transparent bg-[oklch(0.14_0.02_262)] text-white">
        <WavyLines />
        <span className="relative text-title-sm">Linee ondulate</span>
      </Frame>
      <Frame label="vortex" className="border-transparent bg-[oklch(0.12_0.02_262)] text-white">
        <Vortex />
        <span className="relative text-title-sm">Vortice</span>
      </Frame>
      <Frame label="starfield · stelle cadenti" className="border-transparent bg-[oklch(0.12_0.03_262)] text-white">
        <Starfield />
        <span className="relative text-title-sm">Cielo stellato</span>
      </Frame>
      <Frame label="flickering-grid">
        <FlickeringGrid />
        <span className="relative text-title-sm">Griglia che lampeggia</span>
      </Frame>
      <Frame label="interactive-grid · passa il cursore">
        <InteractiveGrid />
        <span className="pointer-events-none relative text-title-sm">Griglia che si accende</span>
      </Frame>
      <Frame label="light-rays" className="border-transparent bg-[oklch(0.16_0.03_262)] text-white">
        <LightRays />
        <span className="relative text-title-sm">Raggi di luce</span>
      </Frame>
      <Frame label="spotlight" className="border-transparent bg-[oklch(0.13_0.01_262)] text-white">
        <Spotlight />
        <span className="relative text-title-sm">Spotlight</span>
      </Frame>
      <Frame label="warp-tunnel" className="p-0">
        <WarpTunnel className="flex size-full items-center justify-center">
          <span className="rounded-2xl border border-border bg-card px-4 py-2 text-body-sm font-medium shadow-sm">Tunnel</span>
        </WarpTunnel>
      </Frame>
      <Frame label="dot-reveal · passa il cursore" className="border-transparent bg-[oklch(0.12_0.02_262)] p-0 text-white">
        <DotReveal className="flex size-full items-center justify-center">
          <span className="text-title-sm">Puntini che si aprono</span>
        </DotReveal>
      </Frame>
      <ShaderGallery />
    </div>
  );
}
