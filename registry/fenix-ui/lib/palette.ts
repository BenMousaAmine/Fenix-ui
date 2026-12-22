type Oklch = { l: number; c: number; h: number };

type Scale = { light: Array<string>; dark: Array<string> };

type NeutralId = "cool" | "neutral" | "warm" | "tinted";

type FontId = "geist" | "system" | "rounded" | "serif";

type ThemeSettings = { primary: Oklch; neutral: NeutralId; radius: number; font: FontId };

const lightLightness = [0.993, 0.982, 0.958, 0.93, 0.895, 0.85, 0.79, 0.715];
const lightChroma = [0.017, 0.043, 0.11, 0.21, 0.3, 0.4, 0.51, 0.65];
const darkLightness = [0.17, 0.2, 0.255, 0.3, 0.345, 0.395, 0.455, 0.53];
const darkChroma = [0.087, 0.13, 0.26, 0.39, 0.48, 0.54, 0.63, 0.76];

const neutralLight = [0.993, 0.982, 0.962, 0.943, 0.924, 0.9, 0.866, 0.8, 0.6, 0.56, 0.46, 0.22];
const neutralLightChroma = [0.002, 0.003, 0.005, 0.007, 0.009, 0.01, 0.012, 0.014, 0.016, 0.016, 0.016, 0.016];
const neutralDark = [0.16, 0.185, 0.22, 0.25, 0.28, 0.315, 0.37, 0.46, 0.52, 0.57, 0.74, 0.94];
const neutralDarkChroma = [0.006, 0.008, 0.01, 0.012, 0.013, 0.014, 0.015, 0.016, 0.016, 0.016, 0.012, 0.006];

const fontStacks: Record<FontId, string> = {
  geist: 'var(--font-geist-sans, ui-sans-serif), ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
  system: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
  rounded: 'ui-rounded, "SF Pro Rounded", "Nunito", "Varela Round", system-ui, sans-serif',
  serif: 'ui-serif, "New York", "Iowan Old Style", Georgia, "Times New Roman", serif',
};

const fonts: ReadonlyArray<{ id: FontId; label: string }> = [
  { id: "geist", label: "Geist" },
  { id: "system", label: "System" },
  { id: "rounded", label: "Rounded" },
  { id: "serif", label: "Serif" },
];

const neutrals: Record<NeutralId, { label: string; hue: number | null; chroma: number }> = {
  cool: { label: "Cool", hue: 262, chroma: 0.016 },
  neutral: { label: "Neutral", hue: 0, chroma: 0 },
  warm: { label: "Warm", hue: 70, chroma: 0.012 },
  tinted: { label: "Tinted", hue: null, chroma: 0.024 },
};

const presets: ReadonlyArray<{ id: string; label: string; color: Oklch }> = [
  { id: "blue", label: "Fenix blue", color: { l: 0.58, c: 0.23, h: 262 } },
  { id: "indigo", label: "Indigo", color: { l: 0.52, c: 0.2, h: 285 } },
  { id: "violet", label: "Violet", color: { l: 0.56, c: 0.24, h: 305 } },
  { id: "fuchsia", label: "Fuchsia", color: { l: 0.6, c: 0.24, h: 345 } },
  { id: "red", label: "Red", color: { l: 0.58, c: 0.22, h: 25 } },
  { id: "orange", label: "Orange", color: { l: 0.68, c: 0.19, h: 45 } },
  { id: "amber", label: "Amber", color: { l: 0.8, c: 0.16, h: 75 } },
  { id: "lime", label: "Lime", color: { l: 0.82, c: 0.2, h: 128 } },
  { id: "green", label: "Green", color: { l: 0.62, c: 0.17, h: 152 } },
  { id: "teal", label: "Teal", color: { l: 0.64, c: 0.12, h: 182 } },
  { id: "cyan", label: "Cyan", color: { l: 0.68, c: 0.13, h: 215 } },
  { id: "graphite", label: "Graphite", color: { l: 0.32, c: 0.02, h: 262 } },
];

const labelColors: Record<"white" | "black", Oklch> = {
  white: { l: 0.995, c: 0.002, h: 262 },
  black: { l: 0.16, c: 0.01, h: 262 },
};

const minLabelContrast = 4.55;

const hoverShift = 0.035;

const maxHoverMix = 0.3;

const defaultTheme: ThemeSettings = { primary: { l: 0.58, c: 0.23, h: 262 }, neutral: "cool", radius: 0.625, font: "geist" };

function round(value: number, digits = 3): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function toLinearRgb({ l, c, h }: Oklch): [number, number, number] {
  const angle = (h * Math.PI) / 180;
  const a = c * Math.cos(angle);
  const b = c * Math.sin(angle);
  const l1 = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m1 = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s1 = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l1 - 3.3077115913 * m1 + 0.2309699292 * s1, -1.2684380046 * l1 + 2.6097574011 * m1 - 0.3413193965 * s1, -0.0041960863 * l1 - 0.7034186147 * m1 + 1.707614701 * s1];
}

function inGamut(color: Oklch): boolean {
  return toLinearRgb(color).every((channel) => channel >= -0.0005 && channel <= 1.0005);
}

function clampToGamut(color: Oklch): Oklch {
  if (inGamut(color)) return color;
  let low = 0;
  let high = color.c;
  for (let step = 0; step < 18; step += 1) {
    const mid = (low + high) / 2;
    if (inGamut({ ...color, c: mid })) low = mid;
    else high = mid;
  }
  return { ...color, c: low };
}

function luminance(color: Oklch): number {
  const [r, g, b] = toLinearRgb(color).map((channel) => Math.min(1, Math.max(0, channel))) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: Oklch, b: Oklch): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

function format({ l, c, h }: Oklch): string {
  return `oklch(${round(l)} ${round(c)} ${round(h, 1)})`;
}

function parse(value: string): Oklch | null {
  const match = value.match(/oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/);
  if (!match) return null;
  return { l: Number(match[1]), c: Number(match[2]), h: Number(match[3]) };
}

function hexToOklch(hex: string): Oklch | null {
  const clean = hex.trim().replace(/^#/, "");
  const full = clean.length === 3 ? clean.split("").map((char) => char + char).join("") : clean;
  if (!/^[0-9a-f]{6}$/i.test(full)) return null;
  const [r, g, b] = [0, 2, 4].map((index) => {
    const channel = Number.parseInt(full.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  const l1 = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m1 = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s1 = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const l = 0.2104542553 * l1 + 0.793617785 * m1 - 0.0040720468 * s1;
  const a = 1.9779984951 * l1 - 2.428592205 * m1 + 0.4505937099 * s1;
  const bb = 0.0259040371 * l1 + 0.7827717662 * m1 - 0.808675766 * s1;
  const c = Math.sqrt(a * a + bb * bb);
  const h = ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360;
  return { l: round(l), c: round(c), h: round(h, 1) };
}

function oklchToHex(color: Oklch): string {
  return `#${toLinearRgb(clampToGamut(color))
    .map((channel) => {
      const value = Math.min(1, Math.max(0, channel));
      const gamma = value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055;
      return Math.round(gamma * 255)
        .toString(16)
        .padStart(2, "0");
    })
    .join("")}`;
}

function reachLabelContrast(color: Oklch, label: "white" | "black"): Oklch {
  const step = label === "white" ? -0.001 : 0.001;
  let current = clampToGamut(color);
  while (contrast(current, labelColors[label]) < minLabelContrast) current = clampToGamut({ ...color, l: round(current.l + step) });
  return current;
}

function scaleColors(base: Oklch): { light: Array<Oklch>; dark: Array<Oklch> } {
  const { l, c, h } = base;
  const label = foregroundFor(base);
  const light = lightLightness.map((lightness, index) => ({ l: lightness, c: c * (lightChroma[index] ?? 0), h }));
  light.push(reachLabelContrast({ l, c, h }, label));
  light.push({ l: l > 0.72 ? l - 0.05 : l - 0.04, c, h });
  light.push({ l: Math.min(0.52, l - 0.06), c: c * 0.85, h });
  light.push({ l: 0.3, c: c * 0.45, h });
  const dark = darkLightness.map((lightness, index) => ({ l: lightness, c: c * (darkChroma[index] ?? 0), h }));
  const l9 = l < 0.6 ? l + 0.02 : l;
  dark.push(reachLabelContrast({ l: l9, c, h }, label));
  dark.push({ l: Math.min(0.9, l9 + 0.06), c: c * 0.92, h });
  dark.push({ l: 0.78, c: c * 0.6, h });
  dark.push({ l: 0.92, c: c * 0.2, h });
  return { light: light.map(clampToGamut), dark: dark.map(clampToGamut) };
}

function generateScale(base: Oklch): Scale {
  const colors = scaleColors(base);
  return { light: colors.light.map(format), dark: colors.dark.map(format) };
}

function generateNeutral(neutral: NeutralId, brandHue: number): Scale {
  const spec = neutrals[neutral];
  const hue = spec.hue ?? brandHue;
  const factor = spec.chroma / 0.016;
  return {
    light: neutralLight.map((l, index) => format({ l, c: (neutralLightChroma[index] ?? 0) * factor, h: hue })),
    dark: neutralDark.map((l, index) => format({ l, c: (neutralDarkChroma[index] ?? 0) * factor, h: hue })),
  };
}

function foregroundFor(color: Oklch): "white" | "black" {
  const shown = clampToGamut(color);
  return contrast(shown, labelColors.white) >= contrast(shown, labelColors.black) ? "white" : "black";
}

function mixColors(from: Oklch, to: Oklch, amount: number): Oklch {
  const [a1, b1] = [from.c * Math.cos((from.h * Math.PI) / 180), from.c * Math.sin((from.h * Math.PI) / 180)];
  const [a2, b2] = [to.c * Math.cos((to.h * Math.PI) / 180), to.c * Math.sin((to.h * Math.PI) / 180)];
  const a = a1 + (a2 - a1) * amount;
  const b = b1 + (b2 - b1) * amount;
  return { l: from.l + (to.l - from.l) * amount, c: Math.hypot(a, b), h: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360 };
}

function textLift(color: Oklch, pole: Oklch, surface: Oklch): number {
  let percent = 0;
  while (percent < 100 && contrast(mixColors(color, pole, percent / 100), surface) < minLabelContrast) percent += 1;
  return percent;
}

function hoverColor(color: Oklch, label: "white" | "black", mode: "light" | "dark"): string {
  const away = label === "white" ? "black" : "white";
  const share = (pole: "white" | "black") => hoverShift / Math.abs(labelColors[pole].l - color.l);
  const canDarken = label === "black" && mode === "light" && contrast(mixColors(color, labelColors.black, share("black")), labelColors.black) >= minLabelContrast;
  const pole = !canDarken && share(away) <= maxHoverMix ? away : label;
  return `color-mix(in oklab, var(--primary), var(--fenix-${pole}) ${round(share(pole) * 100, 1)}%)`;
}

function primaryStates(primary: Oklch, neutral: NeutralId): Scale {
  const colors = scaleColors(primary);
  const grays = generateNeutral(neutral, primary.h);
  const label = foregroundFor(colors.light[8] ?? primary);
  const lines = (step9: Oklch, pole: Oklch, surface: Oklch, mode: "light" | "dark") => [`  --fenix-text-lift: ${textLift(step9, pole, surface)}%;`, `  --primary-hover: ${hoverColor(step9, label, mode)};`];
  return {
    light: lines(colors.light[8] ?? primary, labelColors.black, parse(grays.light[1] ?? "") ?? labelColors.white, "light"),
    dark: lines(colors.dark[8] ?? primary, labelColors.white, parse(grays.dark[1] ?? "") ?? labelColors.black, "dark"),
  };
}

function themeReport(settings: ThemeSettings) {
  const colors = scaleColors(settings.primary);
  const step9 = colors.light[8] ?? settings.primary;
  const fg = foregroundFor(step9);
  return {
    foreground: fg,
    button: contrast(step9, labelColors[fg]),
    text: contrast(colors.light[10] ?? step9, colors.light[1] ?? step9),
    darkText: contrast(colors.dark[10] ?? step9, colors.dark[1] ?? step9),
  };
}

function shadowColor(neutral: NeutralId, brandHue: number): string {
  const { hue, chroma } = neutrals[neutral];
  return `0.22 ${round((0.02 * chroma) / 0.016)} ${round(hue ?? brandHue, 1)}`;
}

function isDefault(settings: ThemeSettings): boolean {
  return JSON.stringify(settings) === JSON.stringify(defaultTheme);
}

function buildThemeCss(settings: ThemeSettings): string {
  if (isDefault(settings)) return "";
  const primary = generateScale(settings.primary);
  const neutral = generateNeutral(settings.neutral, settings.primary.h);
  const states = primaryStates(settings.primary, settings.neutral);
  const report = themeReport(settings);
  const foreground = report.foreground === "white" ? "var(--fenix-white)" : "var(--fenix-black)";
  const block = (scale: Scale["light"], gray: Scale["light"]) => [...scale.map((value, index) => `  --fenix-blue-${index + 1}: ${value};`), ...gray.map((value, index) => `  --fenix-gray-${index + 1}: ${value};`)].join("\n");
  const shared = [`  --primary-foreground: ${foreground};`, `  --sidebar-primary-foreground: ${foreground};`, `  --info-foreground: ${foreground};`, `  --chart-1: var(--fenix-blue-9);`, `  --fenix-shadow-color: ${shadowColor(settings.neutral, settings.primary.h)};`, `  --radius: ${settings.radius}rem;`, `  --fenix-hue: ${round(settings.primary.h, 1)};`, `  --fenix-chroma: ${round(settings.primary.c)};`, ...states.light].join("\n");
  return `:root {\n${block(primary.light, neutral.light)}\n${shared}\n}\n\n.dark {\n${block(primary.dark, neutral.dark)}\n  --fenix-shadow-color: 0 0 0;\n${states.dark.join("\n")}\n}\n\n:root,\nbody {\n  --fenix-font-sans: ${fontStacks[settings.font]};\n}\n`;
}

export { buildThemeCss, clampToGamut, contrast, defaultTheme, fonts, fontStacks, foregroundFor, format, generateNeutral, generateScale, hexToOklch, isDefault, neutrals, oklchToHex, parse, presets, primaryStates, scaleColors, themeReport };
export type { FontId, NeutralId, Oklch, Scale, ThemeSettings };
