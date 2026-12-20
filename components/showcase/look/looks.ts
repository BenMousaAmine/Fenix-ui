import { defaultLiquidGlass, type LiquidGlassSettings } from "@/registry/fenix-ui/lib/liquid-glass";
import { buildThemeCss, generateNeutral, type NeutralId, type Oklch } from "@/registry/fenix-ui/lib/palette";

type LookId = "ember" | "paper" | "harbor" | "print" | "sorbet" | "glass";

type LookFont = "zilla" | "schibsted" | "geist" | "newsreader" | "figtree";

type LookSettings = { primary: Oklch | null; neutral: NeutralId; radius: number; font: LookFont };

type Look = { id: LookId; label: string; swatch: string; wallpaper: string; dark: boolean; glass: boolean; settings: LookSettings };

const lookFonts: ReadonlyArray<{ id: LookFont; family: string; variable: string; fallback: string }> = [
  { id: "zilla", family: "Zilla Slab", variable: "--font-zilla", fallback: "serif" },
  { id: "schibsted", family: "Schibsted Grotesk", variable: "--font-schibsted", fallback: "sans-serif" },
  { id: "geist", family: "Geist", variable: "--font-geist-sans", fallback: "sans-serif" },
  { id: "newsreader", family: "Newsreader", variable: "--font-newsreader", fallback: "serif" },
  { id: "figtree", family: "Figtree", variable: "--font-figtree", fallback: "sans-serif" },
];

const looks: ReadonlyArray<Look> = [
  { id: "ember", label: "Ember", swatch: "oklch(0.7 0.18 48)", wallpaper: "dusk", dark: true, glass: false, settings: { primary: { l: 0.7, c: 0.18, h: 48 }, neutral: "warm", radius: 0.25, font: "zilla" } },
  { id: "paper", label: "Paper", swatch: "oklch(0.22 0 0)", wallpaper: "mono", dark: false, glass: false, settings: { primary: null, neutral: "neutral", radius: 0.625, font: "schibsted" } },
  { id: "harbor", label: "Harbor", swatch: "oklch(0.76 0.125 205)", wallpaper: "waves", dark: true, glass: false, settings: { primary: { l: 0.76, c: 0.125, h: 205 }, neutral: "cool", radius: 0.625, font: "geist" } },
  { id: "print", label: "Print", swatch: "oklch(0.44 0.1 155)", wallpaper: "dunes", dark: false, glass: false, settings: { primary: { l: 0.44, c: 0.1, h: 155 }, neutral: "warm", radius: 0, font: "newsreader" } },
  { id: "sorbet", label: "Sorbet", swatch: "oklch(0.61 0.21 4)", wallpaper: "mesh", dark: false, glass: false, settings: { primary: { l: 0.61, c: 0.21, h: 4 }, neutral: "tinted", radius: 1.25, font: "figtree" } },
  { id: "glass", label: "Glass", swatch: "oklch(0.54 0.2 278)", wallpaper: "aurora", dark: false, glass: true, settings: { primary: { l: 0.54, c: 0.2, h: 278 }, neutral: "cool", radius: 1.25, font: "geist" } },
];

const startLook: LookId = "ember";

const tourOrder: ReadonlyArray<LookId> = ["ember", "print", "harbor", "sorbet", "paper", "glass"];

const inkHue = 250;

const inkChroma = 0.02;

function lookById(id: LookId): Look {
  return looks.find((look) => look.id === id) ?? (looks[0] as Look);
}

function fontById(id: LookFont) {
  return lookFonts.find((font) => font.id === id) ?? (lookFonts[0] as (typeof lookFonts)[number]);
}

function inkScale(grays: ReadonlyArray<string>): ReadonlyArray<string> {
  const darkest = grays[11] ?? "";
  const dark = grays[10] ?? "";
  return [...grays.slice(0, 8), darkest, dark, darkest, darkest];
}

function inkBlock(grays: ReadonlyArray<string>): string {
  const ink = inkScale(grays).map((value, index) => `  --fenix-blue-${index + 1}: ${value};`);
  const gray = grays.map((value, index) => `  --fenix-gray-${index + 1}: ${value};`);
  return [...ink, ...gray].join("\n");
}

function inkCss({ neutral, radius }: LookSettings): string {
  const grays = generateNeutral(neutral, inkHue);
  const shared = ["primary-foreground", "sidebar-primary-foreground", "info-foreground"].map((name) => `  --${name}: var(--fenix-gray-1);`).join("\n");
  return `:root {\n${inkBlock(grays.light)}\n${shared}\n  --chart-1: var(--fenix-blue-9);\n  --radius: ${radius}rem;\n  --fenix-hue: ${inkHue};\n  --fenix-chroma: ${inkChroma};\n}\n\n.dark {\n${inkBlock(grays.dark)}\n}\n`;
}

function colorCss({ primary, neutral, radius }: LookSettings & { primary: Oklch }): string {
  const [css = ""] = buildThemeCss({ primary, neutral, radius, font: "system" }).split("\n:root,\nbody {");
  return css;
}

function themeCss(settings: LookSettings, fontStack: string): string {
  const { primary } = settings;
  const css = primary ? colorCss({ ...settings, primary }) : inkCss(settings);
  return `${css.trimEnd()}\n\n:root,\nbody {\n  --fenix-font-sans: ${fontStack};\n}\n`;
}

function siteCss(settings: LookSettings): string {
  const font = fontById(settings.font);
  return themeCss(settings, `var(${font.variable}), ${font.fallback}`);
}

function exportCss(settings: LookSettings): string {
  const font = fontById(settings.font);
  return themeCss(settings, `"${font.family}", ${font.fallback}`);
}

const lookGlass: LiquidGlassSettings = { ...defaultLiquidGlass, enabled: true, wallpaper: "aurora", scope: "everything", floating: false, tint: 22 };

function sameSettings(a: LookSettings, b: LookSettings): boolean {
  return a.neutral === b.neutral && a.radius === b.radius && a.font === b.font && a.primary?.l === b.primary?.l && a.primary?.c === b.primary?.c && a.primary?.h === b.primary?.h;
}

export { exportCss, fontById, inkHue, lookById, lookFonts, lookGlass, looks, sameSettings, siteCss, startLook, tourOrder };
export type { Look, LookFont, LookId, LookSettings };
