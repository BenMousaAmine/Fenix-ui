import { cn } from "@/lib/utils";
import { CopyCommand } from "@/components/showcase/copy-command";

const steps = [
  {
    title: "Install the mode",
    body: "It brings the CSS, the useLiquidGlass hook, the settings panel and the lens engine. Fenix base and ThemeScript come with it.",
    command: "npx shadcn@latest add @fenix-ui/liquid-glass",
  },
  {
    title: "Import the CSS",
    body: "Right after the Fenix tokens in your global CSS.",
    code: `@import "tailwindcss";
@import "../styles/fenix/index.css";
@import "../styles/fenix/liquid-glass.css";`,
  },
  {
    title: "Mount the script and the lenses",
    body: "ThemeScript applies the saved mode before the first paint. LensFilter adds the pointer light, LiquidGlassLens gives every bar, menu and control its own refraction.",
    code: `<html lang="en" suppressHydrationWarning>
  <head>
    <ThemeScript />
  </head>
  <body>
    {children}
    <LensFilter />
    <LiquidGlassLens />
  </body>
</html>`,
  },
  {
    title: "Let people switch it on",
    body: "Drop the panel in your header, or drive it from your own settings with the hook.",
    code: `<LiquidGlassCustomizer />

const [glass, setGlass] = useLiquidGlass();
setGlass({ enabled: true, preset: "water", scope: "bars", wallpaper: "dunes" });`,
  },
  {
    title: "Or ship it always on",
    body: "Set the attributes on the html tag and tune the material with three variables.",
    code: `<html data-liquid-glass="water" data-glass-wallpaper="dunes"
  data-glass-lens="soft" data-glass-controls data-glass-floating>

:root[data-liquid-glass] {
  --lg-tint: 18%;
  --lg-blur: 12px;
  --lg-specular: 0.65;
}`,
  },
] as const;

export function GlassSetup({ className }: { className?: string }) {
  return (
    <ol className={cn("grid gap-6 lg:grid-cols-2", className)}>
      {steps.map((step, index) => (
        <li key={step.title} className="flex min-w-0 flex-col gap-3 rounded-3xl border border-border bg-card p-5">
          <div className="flex items-start gap-3">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-caption font-semibold text-primary-foreground">{index + 1}</span>
            <div className="flex flex-col gap-1">
              <h3 className="text-body font-semibold">{step.title}</h3>
              <p className="text-body-sm text-muted-foreground">{step.body}</p>
            </div>
          </div>
          {"command" in step ? (
            <CopyCommand command={step.command} />
          ) : (
            <pre className="overflow-x-auto rounded-2xl bg-fenix-gray-12 p-4 font-mono text-caption leading-relaxed text-fenix-gray-1 dark:bg-black dark:text-fenix-gray-12">
              <code>{step.code}</code>
            </pre>
          )}
        </li>
      ))}
    </ol>
  );
}
