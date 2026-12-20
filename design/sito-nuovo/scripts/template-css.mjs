import { writeFileSync } from "node:fs";
const palette = await import(`${process.cwd()}/lib/palette.ts`);
const make = (l, c, h, neutral, radius, font, dark) => ({ dark, css: `${palette.buildThemeCss({ primary: { l, c, h }, neutral, radius, font: "system" })}:root, body { --fenix-font-sans: ${font}; }` });
writeFileSync("shots/templates.json", JSON.stringify({
  startup: make(0.54, 0.2, 278, "cool", 0.75, "var(--font-geist-sans), sans-serif", false),
  workspace: make(0.44, 0.1, 155, "warm", 0.25, "var(--font-schibsted), sans-serif", false),
  store: make(0.5, 0.13, 38, "warm", 0, "var(--font-newsreader), serif", false),
  bank: make(0.76, 0.125, 205, "cool", 0.75, "var(--font-geist-sans), sans-serif", true),
  assistant: make(0.7, 0.18, 48, "warm", 1, "var(--font-figtree), sans-serif", true),
  creator: make(0.61, 0.21, 4, "tinted", 1.25, "var(--font-figtree), sans-serif", false),
}));
