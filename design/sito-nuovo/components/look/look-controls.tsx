"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import { useLook } from "@/components/look/look-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import { exportCss, fontById, fonts, looks, type FontId } from "@/lib/looks";
import { hexToOklch, oklchToHex, presets, type Oklch } from "@/lib/palette";
import { cn } from "@/lib/utils";

const corners = [
  { value: "0", label: "Square" },
  { value: "0.25", label: "Tight" },
  { value: "0.625", label: "Soft" },
  { value: "1.25", label: "Round" },
];

const inkHex = "#1c1c1c";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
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

function LightChoice() {
  const { settings, toggleDark } = useLook();
  return (
    <Row label="Mode">
      <SegmentedControl size="sm" value={settings.dark ? "dark" : "light"} onValueChange={toggleDark} aria-label="Mode" className="w-full">
        <SegmentedControlItem value="light">Light</SegmentedControlItem>
        <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
      </SegmentedControl>
    </Row>
  );
}

function sameColor(a: Oklch | null, b: Oklch): boolean {
  return a !== null && a.l === b.l && a.c === b.c && a.h === b.h;
}

function ColorChoice() {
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
    <Row label="Color">
      <div role="group" aria-label="Color" className="grid grid-cols-6 gap-1.5">
        {presets.map((preset) => {
          const on = sameColor(settings.primary, preset.color);
          return (
            <button key={preset.id} type="button" aria-pressed={on} aria-label={preset.label} onClick={() => update({ primary: preset.color })} className="flex aspect-square items-center justify-center rounded-lg outline-none ring-offset-2 ring-offset-card focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:ring-2 aria-pressed:ring-foreground" style={{ background: `oklch(${preset.color.l} ${preset.color.c} ${preset.color.h})` }}>
              {on && <Check className={cn("size-4", preset.color.l > 0.72 ? "text-fenix-black" : "text-fenix-white")} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-2">
        <label htmlFor={`${id}-hex`} className="flex-1 text-footnote text-muted-foreground">
          Your brand color
        </label>
        <Input id={`${id}-hex`} value={hex} onChange={(event) => type(event.target.value)} spellCheck={false} maxLength={7} className="h-9 w-24 font-mono text-footnote" />
      </div>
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
      <Select items={fonts.map((font) => ({ value: font.id, label: font.label }))} value={settings.font} onValueChange={(value) => value && update({ font: value as FontId })}>
        <SelectTrigger aria-label="Font" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {fonts.map((font) => (
            <SelectItem key={font.id} value={font.id}>
              <span style={{ fontFamily: `var(${font.variable})` }}>{font.label}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Row>
  );
}

function GlassChoice() {
  const { settings, update } = useLook();
  const id = useId();
  return (
    <div className="flex min-h-9 items-center justify-between gap-3">
      <label htmlFor={id} className="text-footnote font-medium">
        Liquid glass
        <span className="block font-normal text-muted-foreground">Bends light in Chrome and Edge</span>
      </label>
      <Switch id={id} checked={settings.glass} onCheckedChange={(glass) => update({ glass })} />
    </div>
  );
}

function TakeIt() {
  const { settings, edited, reset } = useLook();

  async function copy() {
    try {
      await navigator.clipboard.writeText(exportCss(settings));
      toast.success("Theme copied", { description: `Paste it in globals.css after the Fenix import, and load ${fontById(settings.font).family} with next/font.` });
    } catch {
      toast.error("The browser blocked the copy", { description: "Try again from Chrome, Edge or Safari with the page in focus." });
    }
  }

  return (
    <div className="flex flex-col gap-1 border-t border-border pt-4">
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
    <div className="flex flex-1 flex-col gap-4">
      <LookChoice />
      <LightChoice />
      <ColorChoice />
      <CornerChoice />
      <FontChoice />
      <GlassChoice />
      <div className="mt-auto">
        <TakeIt />
      </div>
    </div>
  );
}
