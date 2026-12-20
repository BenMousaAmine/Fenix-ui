import { foregroundFor, generateNeutral, generateScale, type NeutralId, type Oklch } from "@/lib/palette";

type ScopeTheme = { primary: Oklch | null; neutral: NeutralId; radius: number; font: string };

const semantic = `
  --background: var(--fenix-gray-2);
  --foreground: var(--fenix-gray-12);
  --card: var(--fenix-gray-1);
  --card-foreground: var(--fenix-gray-12);
  --popover: var(--fenix-gray-1);
  --popover-foreground: var(--fenix-gray-12);
  --primary: var(--fenix-blue-9);
  --secondary: var(--fenix-gray-3);
  --secondary-foreground: var(--fenix-gray-12);
  --muted: var(--fenix-gray-3);
  --muted-foreground: var(--fenix-gray-11);
  --accent: var(--fenix-gray-4);
  --accent-foreground: var(--fenix-gray-12);
  --border: var(--fenix-gray-6);
  --input: var(--fenix-gray-7);
  --ring: var(--fenix-blue-8);
  --info: var(--fenix-blue-9);
  --info-soft: var(--fenix-blue-3);
  --info-text: var(--fenix-blue-11);`;

function steps(name: string, values: ReadonlyArray<string>): string {
  return values.map((value, index) => `  --fenix-${name}-${index + 1}: ${value};`).join("\n");
}

function inkScale(grays: ReadonlyArray<string>): Array<string> {
  return grays.map((value, index) => {
    if (index === 8) return grays[11] ?? value;
    if (index === 9) return grays[10] ?? value;
    if (index === 10) return grays[11] ?? value;
    return value;
  });
}

function scopeCss(selector: string, theme: ScopeTheme): string {
  const neutral = generateNeutral(theme.neutral, theme.primary?.h ?? 0);
  const scale = theme.primary ? generateScale(theme.primary) : { light: inkScale(neutral.light), dark: inkScale(neutral.dark) };
  const tone = theme.primary && foregroundFor(theme.primary) === "white" ? "var(--fenix-white)" : "var(--fenix-black)";
  const foreground = theme.primary ? tone : "var(--fenix-gray-1)";
  return `${selector} {
${steps("blue", scale.light)}
${steps("gray", neutral.light)}${semantic}
  --primary-foreground: ${foreground};
  --info-foreground: ${foreground};
  --radius: ${theme.radius}rem;
  --fenix-font-sans: ${theme.font};
  font-family: ${theme.font};
  color: var(--foreground);
}
.dark ${selector} {
${steps("blue", scale.dark)}
${steps("gray", neutral.dark)}
}
`;
}

function inkCss(radius: number): string {
  const neutral = generateNeutral("neutral", 0);
  const block = (grays: ReadonlyArray<string>) => `${steps("blue", inkScale(grays))}\n${steps("gray", grays)}`;
  return `:root {
${block(neutral.light)}
  --primary-foreground: var(--fenix-gray-1);
  --info-foreground: var(--fenix-gray-1);
  --chart-1: var(--fenix-blue-9);
  --radius: ${radius}rem;
  --fenix-hue: 250;
  --fenix-chroma: 0.02;
}
.dark {
${block(neutral.dark)}
}
`;
}

export { inkCss, scopeCss };
export type { ScopeTheme };
