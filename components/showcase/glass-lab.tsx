"use client";

import { useState } from "react";
import { Check, Copy, RotateCcw, Shuffle } from "lucide-react";
import { GlassScene, type GlassShape, type GlassWallpaper, type SceneOptics } from "@/registry/fenix-ui/effects/glass-scene";
import { defaultOptics, opticsLimits, opticsPresets, type GlassOptics, type OpticsPreset } from "@/registry/fenix-ui/lib/glass-optics";
import { Button } from "@/registry/fenix-ui/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Slider } from "@/registry/fenix-ui/ui/slider";
import { Switch } from "@/registry/fenix-ui/ui/switch";

const startShapes: Array<GlassShape> = [
  { id: "goccia", x: 0.3, y: 0.42, width: 170, height: 170, label: "Goccia" },
  { id: "tessera", x: 0.64, y: 0.38, width: 230, height: 140, radius: 44, label: "Tessera" },
  { id: "perla", x: 0.5, y: 0.72, width: 120, height: 120, label: "Perla" },
];

const startOptics: SceneOptics = { ...defaultOptics, merge: 36 };

const controls: Array<{ key: keyof SceneOptics; label: string; unit?: string }> = [
  { key: "refraction", label: "Indice di rifrazione" },
  { key: "thickness", label: "Spessore", unit: "px" },
  { key: "bevel", label: "Bordo", unit: "px" },
  { key: "dispersion", label: "Dispersione" },
  { key: "frost", label: "Smerigliatura", unit: "px" },
  { key: "merge", label: "Fusione", unit: "px" },
  { key: "specular", label: "Riflesso" },
  { key: "tint", label: "Tinta" },
  { key: "saturation", label: "Saturazione" },
  { key: "zoom", label: "Ingrandimento" },
];

const limits: Record<keyof SceneOptics, { min: number; max: number; step: number }> = { ...opticsLimits, merge: { min: 0, max: 90, step: 1 } };

const presetLabels: Record<OpticsPreset, string> = { acqua: "Acqua", cristallo: "Cristallo", ghiaccio: "Ghiaccio", prisma: "Prisma" };

const wallpapers: Array<{ value: GlassWallpaper; label: string }> = [
  { value: "aurora", label: "Aurora" },
  { value: "lines", label: "Righe" },
  { value: "type", label: "Parole" },
  { value: "dusk", label: "Tramonto" },
];

function format(value: number, step: number): string {
  return step < 1 ? value.toFixed(2).replace(".", ",") : String(Math.round(value));
}

function scatter(shapes: ReadonlyArray<GlassShape>, seed: number): Array<GlassShape> {
  return shapes.map((shape, index) => {
    const a = Math.sin(seed * 12.9898 + index * 78.233) * 43758.5453;
    const b = Math.sin(seed * 39.3468 + index * 11.135) * 24634.6345;
    return { ...shape, x: 0.18 + (a - Math.floor(a)) * 0.64, y: 0.2 + (b - Math.floor(b)) * 0.6 };
  });
}

export function GlassLab() {
  const [optics, setOptics] = useState<SceneOptics>(startOptics);
  const [shapes, setShapes] = useState<Array<GlassShape>>(startShapes);
  const [wallpaper, setWallpaper] = useState<GlassWallpaper>("aurora");
  const [preset, setPreset] = useState<OpticsPreset | "custom">("custom");
  const [debug, setDebug] = useState(false);
  const [seed, setSeed] = useState(1);
  const [copied, setCopied] = useState(false);

  const changed = (Object.keys(optics) as Array<keyof SceneOptics>).filter((key) => optics[key] !== startOptics[key]);
  const code = `<GlassScene\n  shapes={shapes}\n  wallpaper="${wallpaper}"\n  optics={{ ${(changed.length ? changed : (["refraction"] as Array<keyof SceneOptics>)).map((key) => `${key}: ${Number(optics[key].toFixed(2))}`).join(", ")} }}\n/>`;

  const choosePreset = (value: OpticsPreset | "custom") => {
    setPreset(value);
    if (value !== "custom") setOptics((current) => ({ ...current, ...(opticsPresets[value] as GlassOptics) }));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="flex min-w-0 flex-col gap-3">
        <GlassScene
          shapes={shapes}
          onShapesChange={setShapes}
          optics={optics}
          wallpaper={wallpaper}
          debug={debug}
          interactive
          label="Laboratorio del vetro: trascina le gocce"
          className="h-[26rem] rounded-3xl sm:h-[34rem]"
        />
        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl aria-label="Sfondo" size="sm" value={wallpaper} onValueChange={setWallpaper}>
            {wallpapers.map((item) => (
              <SegmentedControlItem key={item.value} value={item.value}>
                {item.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSeed((current) => current + 1);
              setShapes((current) => scatter(current, seed + 1));
            }}
          >
            <Shuffle />
            Sparpaglia
          </Button>
          <label className="ml-auto flex items-center gap-2 text-footnote text-muted-foreground">
            <Switch size="sm" checked={debug} onCheckedChange={(checked) => setDebug(checked)} />
            Mostra la mappa
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-body-sm font-medium">Il tuo vetro</p>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => {
              setOptics(startOptics);
              setShapes(startShapes);
              setPreset("custom");
            }}
          >
            <RotateCcw />
            Ripristina
          </Button>
        </div>
        <Select
          items={[{ value: "custom", label: "Personalizzato" }, ...(Object.keys(presetLabels) as Array<OpticsPreset>).map((key) => ({ value: key, label: presetLabels[key] }))]}
          value={preset}
          onValueChange={(value) => choosePreset(String(value) as OpticsPreset | "custom")}
        >
          <SelectTrigger size="sm" aria-label="Preset" className="w-full min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="custom">Personalizzato</SelectItem>
            {(Object.keys(presetLabels) as Array<OpticsPreset>).map((key) => (
              <SelectItem key={key} value={key}>
                {presetLabels[key]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {controls.map((control) => {
          const limit = limits[control.key];
          return (
            <div key={control.key} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-footnote">
                <span className="text-muted-foreground">{control.label}</span>
                <span className="font-mono tabular-nums">
                  {format(optics[control.key], limit.step)}
                  {control.unit ? ` ${control.unit}` : ""}
                </span>
              </div>
              <Slider
                value={optics[control.key]}
                min={limit.min}
                max={limit.max}
                step={limit.step}
                aria-label={control.label}
                onValueChange={(next) => {
                  const value = Array.isArray(next) ? (next[0] ?? limit.min) : (next as number);
                  setPreset("custom");
                  setOptics((current) => ({ ...current, [control.key]: value }));
                }}
              />
            </div>
          );
        })}
        <div className="relative overflow-hidden rounded-2xl bg-fenix-gray-12 text-fenix-gray-1 dark:bg-black dark:text-fenix-gray-12">
          <button
            type="button"
            onClick={() => void copy()}
            className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md px-2 py-1 text-caption text-white/70 outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40"
          >
            {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
            {copied ? "Copiato" : "Copia"}
          </button>
          <pre className="overflow-x-auto p-3 pt-9 font-mono text-caption leading-relaxed">
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
