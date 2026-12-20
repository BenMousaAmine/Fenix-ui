"use client";

import { DocsShell } from "@/components/docs/docs-shell";
import { Bullets, DocSection, DocTitle, Facts, Inline, Step, Steps } from "@/components/docs/prose";
import { useLook } from "@/components/look/look-provider";
import { Button } from "@/components/ui/button";
import { addCommand } from "@/lib/library";

const sections = [
  { id: "try", title: "See it on this site" },
  { id: "when", title: "When to use it" },
  { id: "setup", title: "Setup" },
  { id: "settings", title: "Settings" },
  { id: "browsers", title: "Browsers and fallbacks" },
];

const cssCode = `@import "tailwindcss";
@import "../styles/fenix/index.css";
@import "../styles/fenix/liquid-glass.css";`;

const layoutCode = `<html lang="en" suppressHydrationWarning>
  <head>
    <ThemeScript />
  </head>
  <body>
    {children}
    <LensFilter />
    <LiquidGlassLens />
  </body>
</html>`;

const switchCode = `<LiquidGlassCustomizer />

const [glass, setGlass] = useLiquidGlass();
setGlass({ enabled: true, preset: "water", scope: "bars", wallpaper: "dunes" });`;

function GlassSwitch() {
  const { settings, update } = useLook();
  return (
    <Button className="w-fit" onClick={() => update({ glass: !settings.glass })}>
      {settings.glass ? "Turn glass off" : "Turn glass on for this site"}
    </Button>
  );
}

export function LiquidGlassDocs() {
  return (
    <DocsShell route="docs-liquid-glass" sections={sections}>
      <DocTitle title="Liquid Glass">Bars, menus and controls that bend what is behind them, in the style of iOS and macOS. Use it on one piece or on the whole app.</DocTitle>
      <DocSection id="try" title="See it on this site">
        <GlassSwitch />
      </DocSection>
      <DocSection id="when" title="When to use it">
        <Bullets
          items={[
            "It suits media, creative tools and personal apps, anything that lives over pictures.",
            "Avoid it for dense data, long reading and forms.",
            "Keep content on calm surfaces and let only bars, menus and controls be glass. That is the default.",
          ]}
        />
      </DocSection>
      <DocSection id="setup" title="Setup">
        <div className="pl-4 pt-2">
          <Steps>
            <Step title="Add the mode" code={addCommand("liquid-glass")} label="Terminal" />
            <Step title="Import the CSS" code={cssCode} label="app/globals.css">
              Right after the Fenix theme.
            </Step>
            <Step title="Set up the layout" code={layoutCode} label="app/layout.tsx">
              The script applies the saved mode before the page shows. The lenses give each bar and control its own bend.
            </Step>
            <Step title="Let people switch it on" code={switchCode} label="Anywhere in a client component">
              Use the ready-made panel, or the hook with your own settings.
            </Step>
          </Steps>
        </div>
      </DocSection>
      <DocSection id="settings" title="Settings">
        <p>The mode lives in attributes on the html element, so you can also ship it always on.</p>
        <Facts
          head={["Attribute", "What it changes"]}
          rows={[
            [<Inline key="1">data-liquid-glass</Inline>, "The style: water, crystal, ice or prism."],
            [<Inline key="2">data-glass-wallpaper</Inline>, "The picture behind the page. It follows your color."],
            [<Inline key="3">data-glass-lens</Inline>, "How much it bends: off, soft or strong."],
            [<Inline key="4">data-glass-scope</Inline>, "Set it to everything and cards become glass too."],
            [<Inline key="5">data-glass-controls</Inline>, "Buttons, switches and sliders in glass."],
          ]}
        />
      </DocSection>
      <DocSection id="browsers" title="Browsers and fallbacks">
        <Bullets
          items={[
            "Chrome, Edge and other Chromium browsers bend the light for real. Safari and Firefox show the same glass with a blur.",
            "When people ask their device for less transparency or more contrast, every surface turns solid.",
          ]}
        />
      </DocSection>
    </DocsShell>
  );
}
