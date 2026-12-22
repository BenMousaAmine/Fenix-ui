import { foregroundFor, generateNeutral, generateScale, primaryStates, scaleColors, type NeutralId, type Oklch } from "@/registry/fenix-ui/lib/palette";

type ScopeTheme = { primary: Oklch; neutral: NeutralId; radius: number; font: string };

const roles: ReadonlyArray<readonly [string, string]> = [
  ["background", "gray-2"],
  ["foreground", "gray-12"],
  ["card", "gray-1"],
  ["card-foreground", "gray-12"],
  ["popover", "gray-1"],
  ["popover-foreground", "gray-12"],
  ["primary", "blue-9"],
  ["secondary", "gray-3"],
  ["secondary-foreground", "gray-12"],
  ["muted", "gray-3"],
  ["muted-foreground", "gray-11"],
  ["accent", "gray-4"],
  ["accent-foreground", "gray-12"],
  ["border", "gray-6"],
  ["info", "blue-9"],
  ["info-soft", "blue-3"],
  ["info-text", "blue-11"],
];

function steps(name: string, values: ReadonlyArray<string>): string {
  return values.map((value, index) => `  --fenix-${name}-${index + 1}: ${value};`).join("\n");
}

function scopeCss(selector: string, { primary, neutral, radius, font }: ScopeTheme): string {
  const scale = generateScale(primary);
  const grays = generateNeutral(neutral, primary.h);
  const states = primaryStates(primary, neutral);
  const foreground = foregroundFor(scaleColors(primary).light[8] ?? primary) === "white" ? "var(--fenix-white)" : "var(--fenix-black)";
  const semantic = roles.map(([role, step]) => `  --${role}: var(--fenix-${step});`).join("\n");
  return `${selector} {
${steps("blue", scale.light)}
${steps("gray", grays.light)}
${semantic}
  --input: color-mix(in oklab, var(--fenix-gray-9) 75%, var(--fenix-gray-8));
  --ring: color-mix(in oklab, var(--fenix-blue-12) 75%, var(--fenix-gray-12));
  --primary-foreground: ${foreground};
  --info-foreground: ${foreground};
${states.light.join("\n")}
  --radius: ${radius}rem;
  --fenix-font-sans: ${font};
  font-family: ${font};
  color: var(--foreground);
}
.dark ${selector} {
${steps("blue", scale.dark)}
${steps("gray", grays.dark)}
  --input: color-mix(in oklab, var(--fenix-gray-9) 60%, var(--fenix-gray-8));
  --ring: color-mix(in oklab, var(--fenix-blue-11) 85%, var(--fenix-blue-12));
${states.dark.join("\n")}
}
`;
}

export { scopeCss };
export type { ScopeTheme };
