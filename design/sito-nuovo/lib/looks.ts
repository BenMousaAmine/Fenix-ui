import { defaultLiquidGlass, type LiquidGlassSettings } from "@/lib/liquid-glass";
import { buildThemeCss, type NeutralId, type Oklch } from "@/lib/palette";
import { inkCss } from "@/lib/scope";

type LookId = "ember" | "paper" | "harbor" | "print" | "sorbet" | "glass";

type FontId = "zilla" | "schibsted" | "geist" | "newsreader" | "figtree";

type LookSettings = { primary: Oklch | null; neutral: NeutralId; radius: number; font: FontId; dark: boolean; glass: boolean };

type Look = { id: LookId; label: string; swatch: string; wallpaper: string; settings: LookSettings };

const fonts: ReadonlyArray<{ id: FontId; label: string; family: string; variable: string; fallback: string }> = [
  { id: "zilla", label: "Zilla Slab", family: "Zilla Slab", variable: "--font-zilla", fallback: "serif" },
  { id: "schibsted", label: "Schibsted Grotesk", family: "Schibsted Grotesk", variable: "--font-schibsted", fallback: "sans-serif" },
  { id: "geist", label: "Geist", family: "Geist", variable: "--font-geist-sans", fallback: "sans-serif" },
  { id: "newsreader", label: "Newsreader", family: "Newsreader", variable: "--font-newsreader", fallback: "serif" },
  { id: "figtree", label: "Figtree", family: "Figtree", variable: "--font-figtree", fallback: "sans-serif" },
];

const looks: ReadonlyArray<Look> = [
  { id: "ember", label: "Ember", swatch: "oklch(0.7 0.18 48)", wallpaper: "dusk", settings: { primary: { l: 0.7, c: 0.18, h: 48 }, neutral: "warm", radius: 0.25, font: "zilla", dark: true, glass: false } },
  { id: "paper", label: "Paper", swatch: "oklch(0.22 0 0)", wallpaper: "mono", settings: { primary: null, neutral: "neutral", radius: 0.625, font: "schibsted", dark: false, glass: false } },
  { id: "harbor", label: "Harbor", swatch: "oklch(0.76 0.125 205)", wallpaper: "waves", settings: { primary: { l: 0.76, c: 0.125, h: 205 }, neutral: "cool", radius: 0.625, font: "geist", dark: true, glass: false } },
  { id: "print", label: "Print", swatch: "oklch(0.44 0.1 155)", wallpaper: "dunes", settings: { primary: { l: 0.44, c: 0.1, h: 155 }, neutral: "warm", radius: 0, font: "newsreader", dark: false, glass: false } },
  { id: "sorbet", label: "Sorbet", swatch: "oklch(0.61 0.21 4)", wallpaper: "mesh", settings: { primary: { l: 0.61, c: 0.21, h: 4 }, neutral: "tinted", radius: 1.25, font: "figtree", dark: false, glass: false } },
  { id: "glass", label: "Glass", swatch: "oklch(0.54 0.2 278)", wallpaper: "aurora", settings: { primary: { l: 0.54, c: 0.2, h: 278 }, neutral: "cool", radius: 1.25, font: "geist", dark: false, glass: true } },
];

const startLook: LookId = "ember";

const tourOrder: ReadonlyArray<LookId> = [startLook, "print", "harbor", "sorbet", "paper", "glass"];

function lookById(id: LookId): Look {
  return looks.find((look) => look.id === id) ?? (looks[0] as Look);
}

function fontById(id: FontId) {
  return fonts.find((font) => font.id === id) ?? (fonts[0] as (typeof fonts)[number]);
}

function themeCss({ primary, neutral, radius }: LookSettings): string {
  return primary ? buildThemeCss({ primary, neutral, radius, font: "system" }) : inkCss(radius);
}

function withFont(css: string, stack: string): string {
  const [theme = css] = css.split("\n:root,\nbody {");
  return `${theme.trimEnd()}\n\n:root,\nbody {\n  --fenix-font-sans: ${stack};\n}\n`;
}

function siteCss(settings: LookSettings): string {
  const font = fontById(settings.font);
  return withFont(themeCss(settings), `var(${font.variable}), ${font.fallback}`);
}

function exportCss(settings: LookSettings): string {
  const font = fontById(settings.font);
  return withFont(themeCss(settings), `"${font.family}", ${font.fallback}`);
}

function glassSettings(settings: LookSettings): LiquidGlassSettings {
  return { ...defaultLiquidGlass, enabled: settings.glass, wallpaper: "aurora", scope: "everything", floating: false, tint: 22 };
}

function sameSettings(a: LookSettings, b: LookSettings): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export { exportCss, fontById, fonts, glassSettings, lookById, looks, sameSettings, siteCss, startLook, tourOrder };
export type { FontId, Look, LookId, LookSettings };
