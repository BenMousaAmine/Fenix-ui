"use client";

import { useEffect, useId, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { Check, Copy, Palette, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { THEME_CSS_KEY, THEME_STYLE_ID } from "@/registry/fenix-ui/components/theme-script";
import { buildThemeCss, defaultTheme, fonts, generateScale, hexToOklch, isDefault, neutrals, oklchToHex, presets, themeReport, type FontId, type NeutralId, type Oklch, type ThemeSettings } from "@/registry/fenix-ui/lib/palette";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/fenix-ui/ui/popover";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Slider } from "@/registry/fenix-ui/ui/slider";

const SETTINGS_KEY = "fenix-theme";
const EVENT = "fenix-theme-change";

const radii = [0, 0.375, 0.625, 0.875, 1.25] as const;

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function readRaw(): string {
  try {
    return window.localStorage.getItem(SETTINGS_KEY) ?? "";
  } catch {
    return "";
  }
}

function parseSettings(raw: string): ThemeSettings {
  if (!raw) return defaultTheme;
  try {
    const value = JSON.parse(raw) as Partial<ThemeSettings>;
    const neutral = value.neutral && value.neutral in neutrals ? value.neutral : defaultTheme.neutral;
    const font = fonts.some((item) => item.id === value.font) ? (value.font as FontId) : defaultTheme.font;
    return { ...defaultTheme, ...value, neutral, font, primary: { ...defaultTheme.primary, ...value.primary } };
  } catch {
    return defaultTheme;
  }
}

function applyTheme(settings: ThemeSettings) {
  const css = buildThemeCss(settings);
  let style = document.getElementById(THEME_STYLE_ID);
  try {
    if (css) {
      window.localStorage.setItem(THEME_CSS_KEY, css);
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } else {
      window.localStorage.removeItem(THEME_CSS_KEY);
      window.localStorage.removeItem(SETTINGS_KEY);
    }
  } catch {
    style = style ?? null;
  }
  if (css) {
    if (!style) {
      style = document.createElement("style");
      style.id = THEME_STYLE_ID;
      document.head.appendChild(style);
    }
    style.textContent = css;
  } else {
    style?.remove();
  }
  window.dispatchEvent(new Event(EVENT));
}

function useThemeSettings() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const settings = useMemo(() => parseSettings(raw), [raw]);
  return [settings, applyTheme] as const;
}

function ratioLabel(value: number): { text: string; tone: string } {
  const ratio = value.toLocaleString("en-US", { maximumFractionDigits: 1 });
  if (value >= 4.5) return { text: `${ratio}:1 · AA`, tone: "bg-success-soft text-success-text" };
  if (value >= 3) return { text: `${ratio}:1 · large text only`, tone: "bg-warning-soft text-warning-text" };
  return { text: `${ratio}:1 · fails`, tone: "bg-danger-soft text-danger-text" };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-footnote font-medium">{title}</p>
      {children}
    </div>
  );
}

function ThemePanel({ className }: { className?: string }) {
  const id = useId();
  const [settings, apply] = useThemeSettings();
  const [hex, setHex] = useState(() => oklchToHex(settings.primary));
  const [copied, setCopied] = useState(false);
  const scale = useMemo(() => generateScale(settings.primary), [settings.primary]);
  const report = useMemo(() => themeReport(settings), [settings]);
  const css = useMemo(() => buildThemeCss(settings) || "/* Default Fenix UI theme: no changes. */", [settings]);
  const preset = presets.find((item) => item.color.l === settings.primary.l && item.color.c === settings.primary.c && item.color.h === settings.primary.h);

  useEffect(() => setHex(oklchToHex(settings.primary)), [settings.primary]);

  const update = (patch: Partial<ThemeSettings>) => apply({ ...settings, ...patch });
  const setPrimary = (patch: Partial<Oklch>) => update({ primary: { ...settings.primary, ...patch } });
  const single = (value: number | ReadonlyArray<number>) => (Array.isArray(value) ? (value[0] ?? 0) : (value as number));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const button = ratioLabel(report.button);
  const text = ratioLabel(Math.min(report.text, report.darkText));

  return (
    <div data-slot="theme-panel" className={cn("flex flex-col gap-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-body font-semibold">Your theme</p>
          <p className="text-caption text-muted-foreground">Changes the whole library live. Saved in this browser.</p>
        </div>
        <button type="button" onClick={() => apply(defaultTheme)} disabled={isDefault(settings)} className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-caption text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-40">
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>
      <Section title="Primary color">
        <div role="radiogroup" aria-label="Preset colors" className="grid grid-cols-6 gap-2">
          {presets.map((item) => {
            const selected = preset?.id === item.id;
            return (
              <button key={item.id} type="button" role="radio" aria-checked={selected} aria-label={item.label} title={item.label} onClick={() => setPrimary(item.color)} className="relative aspect-square rounded-full outline-none ring-offset-2 ring-offset-background transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring aria-checked:ring-2 aria-checked:ring-foreground" style={{ background: `oklch(${item.color.l} ${item.color.c} ${item.color.h})` }}>
                {selected && <Check className={cn("absolute inset-0 m-auto size-4", item.color.l > 0.72 ? "text-black/70" : "text-white")} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
        <div className="flex h-6 overflow-hidden rounded-lg" aria-hidden="true">
          {scale.light.map((value, index) => (
            <span key={index} className="flex-1" style={{ background: value }} />
          ))}
        </div>
        <div className="grid grid-cols-[5.5rem_1fr_2.5rem] items-center gap-x-3 gap-y-3 text-caption">
          <span className="text-muted-foreground">Hue</span>
          <Slider value={settings.primary.h} min={0} max={360} step={1} onValueChange={(value) => setPrimary({ h: single(value) })} aria-label="Hue" />
          <span className="text-right tabular-nums">{Math.round(settings.primary.h)}°</span>
          <span className="text-muted-foreground">Intensity</span>
          <Slider value={settings.primary.c} min={0} max={0.3} step={0.005} onValueChange={(value) => setPrimary({ c: single(value) })} aria-label="Intensity" />
          <span className="text-right tabular-nums">{Math.round((settings.primary.c / 0.3) * 100)}%</span>
          <span className="text-muted-foreground">Lightness</span>
          <Slider value={settings.primary.l} min={0.3} max={0.85} step={0.005} onValueChange={(value) => setPrimary({ l: single(value) })} aria-label="Lightness" />
          <span className="text-right tabular-nums">{Math.round(settings.primary.l * 100)}%</span>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor={`${id}-hex`} className="text-caption text-muted-foreground">
            Your brand color
          </label>
          <input
            id={`${id}-hex`}
            value={hex}
            onChange={(event) => {
              setHex(event.target.value);
              const parsed = hexToOklch(event.target.value);
              if (parsed) setPrimary(parsed);
            }}
            spellCheck={false}
            className="h-8 w-28 rounded-lg border border-input bg-card px-2 font-mono text-caption pointer-coarse:text-body uppercase outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
          />
          <span aria-hidden="true" className="size-6 rounded-md border border-border" style={{ background: `oklch(${settings.primary.l} ${settings.primary.c} ${settings.primary.h})` }} />
        </div>
      </Section>
      <Section title="Grays">
        <SegmentedControl value={settings.neutral} onValueChange={(value: NeutralId) => update({ neutral: value })} size="sm" aria-label="Grays" className="w-full">
          {(Object.keys(neutrals) as Array<NeutralId>).map((item) => (
            <SegmentedControlItem key={item} value={item} className="flex-1">
              {neutrals[item].label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </Section>
      <Section title="Corners">
        <SegmentedControl value={String(settings.radius)} onValueChange={(value: string) => update({ radius: Number(value) })} size="sm" aria-label="Corner radius" className="w-full">
          {radii.map((item) => (
            <SegmentedControlItem key={item} value={String(item)} className="flex-1" aria-label={`${item} rem`}>
              <span aria-hidden="true" className="size-4 border-2 border-current border-b-0 border-r-0" style={{ borderTopLeftRadius: `${item * 12}px` }} />
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </Section>
      <Section title="Font">
        <SegmentedControl value={settings.font} onValueChange={(value: FontId) => update({ font: value })} size="sm" aria-label="Font" className="w-full">
          {fonts.map((item) => (
            <SegmentedControlItem key={item.id} value={item.id} className="flex-1">
              {item.label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </Section>
      <Section title="Readability">
        <ul className="flex flex-col gap-1.5 text-caption">
          <li className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Text on the primary button</span>
            <span className={cn("rounded-full px-2 py-0.5 font-medium tabular-nums", button.tone)}>{button.text}</span>
          </li>
          <li className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Colored text on a soft background</span>
            <span className={cn("rounded-full px-2 py-0.5 font-medium tabular-nums", text.tone)}>{text.text}</span>
          </li>
        </ul>
      </Section>
      <div className="flex flex-col gap-2 border-t border-border pt-4">
        <button type="button" onClick={() => void copy()} className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-footnote font-medium text-primary-foreground transition-opacity hover:opacity-90">
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          {copied ? "CSS copied" : "Copy theme CSS"}
        </button>
        <p className="text-caption text-muted-foreground">Paste it after the Fenix UI tokens in your global CSS.</p>
      </div>
    </div>
  );
}

function ThemeCustomizer({ className }: { className?: string }) {
  const [settings] = useThemeSettings();
  return (
    <Popover>
      <PopoverTrigger aria-label="Customize theme" className={cn("inline-flex h-8 items-center gap-2 rounded-full border border-border bg-card px-3 text-footnote font-medium shadow-xs outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50", className)}>
        <span aria-hidden="true" className="size-3.5 rounded-full ring-1 ring-black/10" style={{ background: `oklch(${settings.primary.l} ${settings.primary.c} ${settings.primary.h})` }} />
        <Palette className="size-3.5 text-muted-foreground" aria-hidden="true" />
        <span className="hidden sm:inline">Theme</span>
      </PopoverTrigger>
      <PopoverContent align="end" className="max-h-[min(40rem,calc(100dvh-5rem))] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto p-4">
        <ThemePanel />
      </PopoverContent>
    </Popover>
  );
}

export { applyTheme, ThemeCustomizer, ThemePanel, useThemeSettings };
