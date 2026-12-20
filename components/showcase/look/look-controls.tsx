"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { Check, Copy, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { exportCss, fontById, lookFonts, looks, type LookFont } from "@/components/showcase/look/looks";
import { useLook, type Mode } from "@/components/showcase/look/look-provider";
import { siteToast } from "@/components/showcase/site-toast";
import { hexToOklch, neutrals, oklchToHex, presets, type NeutralId, type Oklch } from "@/registry/fenix-ui/lib/palette";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Switch } from "@/registry/fenix-ui/ui/switch";

const LiquidGlassCustomizer = dynamic(() => import("@/registry/fenix-ui/components/liquid-glass-panel").then((module) => module.LiquidGlassCustomizer));

const modes: ReadonlyArray<{ value: Mode; label: string }> = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const corners = [
  { value: "0", label: "Square" },
  { value: "0.25", label: "Tight" },
  { value: "0.625", label: "Soft" },
  { value: "1.25", label: "Round" },
];

const grays = (Object.keys(neutrals) as Array<NeutralId>).map((id) => ({ value: id, label: neutrals[id].label }));

const fontItems = lookFonts.map((font) => ({ value: font.id, label: font.family }));

const inkHex = "#1c1c1c";

const lightSwatch = 0.72;

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <p className="text-footnote font-medium">{label}</p>
      {children}
    </div>
  );
}

function LookChoice() {
  const { look, edited, choose } = useLook();
  return (
    <Row label={edited ? `Started from ${look.label}` : "Look"}>
      <div role="group" aria-label="Look" className="grid grid-cols-3 gap-1">
        {looks.map((item) => {
          const on = look.id === item.id;
          return (
            <button key={item.id} type="button" aria-pressed={on} data-look={item.id} onClick={() => choose(item.id)} className={cn("flex h-10 items-center gap-1.5 rounded-lg border border-transparent bg-muted px-2 text-footnote outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50", on && "border-foreground bg-card font-medium")}>
              <span aria-hidden="true" className="size-3 rounded-full ring-1 ring-foreground/25" style={{ background: item.swatch }} />
              {item.label}
            </button>
          );
        })}
      </div>
    </Row>
  );
}

function ModeChoice() {
  const { mode, setMode } = useLook();
  return (
    <Row label="Mode">
      <SegmentedControl size="sm" value={mode} onValueChange={setMode} aria-label="Mode" className="w-full">
        {modes.map((item) => (
          <SegmentedControlItem key={item.value} value={item.value} className="px-1.5">
            {item.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </Row>
  );
}

function sameColor(a: Oklch | null, b: Oklch): boolean {
  return a !== null && a.l === b.l && a.c === b.c && a.h === b.h;
}

function BrandColor() {
  const { settings, update } = useLook();
  const id = useId();
  const current = settings.primary ? oklchToHex(settings.primary) : inkHex;
  const [hex, setHex] = useState(current);

  useEffect(() => setHex(current), [current]);

  function type(value: string) {
    setHex(value);
    const primary = hexToOklch(value);
    if (primary) update({ primary });
  }

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="flex-1 text-footnote text-muted-foreground">
        Your brand color
      </label>
      <Input id={id} value={hex} onChange={(event) => type(event.target.value)} spellCheck={false} maxLength={7} className="h-9 w-24 font-mono text-footnote" />
    </div>
  );
}

function ColorChoice() {
  const { settings, update } = useLook();
  return (
    <Row label="Color">
      <div role="group" aria-label="Color" className="grid grid-cols-6 gap-1.5">
        {presets.map((preset) => {
          const on = sameColor(settings.primary, preset.color);
          return (
            <button key={preset.id} type="button" aria-pressed={on} aria-label={preset.label} onClick={() => update({ primary: preset.color })} className="flex aspect-square items-center justify-center rounded-lg outline-none ring-offset-2 ring-offset-card focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:ring-2 aria-pressed:ring-foreground" style={{ background: `oklch(${preset.color.l} ${preset.color.c} ${preset.color.h})` }}>
              {on && <Check className={cn("size-4", preset.color.l > lightSwatch ? "text-fenix-black" : "text-fenix-white")} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      <BrandColor />
    </Row>
  );
}

function CornerChoice() {
  const { settings, update } = useLook();
  return (
    <Row label="Corners">
      <SegmentedControl size="sm" value={String(settings.radius)} onValueChange={(value: string) => update({ radius: Number(value) })} aria-label="Corners" className="w-full">
        {corners.map((corner) => (
          <SegmentedControlItem key={corner.value} value={corner.value} className="px-1.5">
            {corner.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </Row>
  );
}

function FontChoice() {
  const { settings, update } = useLook();
  return (
    <Row label="Font">
      <Select items={fontItems} value={settings.font} onValueChange={(value) => value && update({ font: value as LookFont })}>
        <SelectTrigger aria-label="Font" className="w-full min-w-0">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {lookFonts.map((font) => (
            <SelectItem key={font.id} value={font.id}>
              <span style={{ fontFamily: `var(${font.variable})` }}>{font.family}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Row>
  );
}

function GrayChoice() {
  const { settings, update } = useLook();
  return (
    <Row label="Grays">
      <Select items={grays} value={settings.neutral} onValueChange={(value) => value && update({ neutral: value as NeutralId })}>
        <SelectTrigger aria-label="Grays" className="w-full min-w-0">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {grays.map((gray) => (
            <SelectItem key={gray.value} value={gray.value}>
              {gray.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Row>
  );
}

function GlassChoice() {
  const { glass, setGlass } = useLook();
  const id = useId();
  return (
    <div className="flex min-h-9 items-center gap-2">
      <label htmlFor={id} className="flex-1 text-footnote font-medium">
        Liquid glass
        <span className="block font-normal text-muted-foreground">Bends light in Chrome and Edge</span>
      </label>
      {glass && <LiquidGlassCustomizer className="px-2 [&>span]:hidden" />}
      <Switch id={id} checked={glass} onCheckedChange={setGlass} />
    </div>
  );
}

function TakeIt() {
  const { settings, edited, reset } = useLook();

  async function copy() {
    try {
      await navigator.clipboard.writeText(exportCss(settings));
      siteToast.success("Theme copied", { description: `Paste it in globals.css after the Fenix import, and load ${fontById(settings.font).family} with next/font.` });
    } catch {
      siteToast.error("The browser blocked the copy", { description: "Click on the page and try again." });
    }
  }

  return (
    <div className="flex flex-col gap-1 border-t border-border pt-3">
      <Button block onClick={copy}>
        <Copy aria-hidden="true" />
        Copy this theme
      </Button>
      <Button block variant="ghost" disabled={!edited} onClick={reset}>
        <RotateCcw aria-hidden="true" />
        Undo my changes
      </Button>
    </div>
  );
}

export function LookControls() {
  return (
    <div className="flex flex-1 flex-col gap-3.5">
      <LookChoice />
      <ModeChoice />
      <ColorChoice />
      <CornerChoice />
      <div className="grid grid-cols-2 gap-2">
        <FontChoice />
        <GrayChoice />
      </div>
      <GlassChoice />
      <div className="mt-auto">
        <TakeIt />
      </div>
    </div>
  );
}
