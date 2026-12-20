import type { Metadata } from "next";
import { CodeBlock } from "@/components/showcase/copy";
import { DocsShell } from "@/components/showcase/docs";
import { GlassSwitch } from "@/components/showcase/docs-parts/glass-switch";
import { Bullets, DocSection, DocTitle, Facts, InlineCode, Step, Steps, TextLink } from "@/components/showcase/docs-prose";
import { GlassRules } from "@/components/showcase/glass-components";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { addCommand } from "@/components/showcase/site-links";

export const metadata: Metadata = {
  title: "Liquid Glass · Docs · Fenix UI",
  description: "Turn on Liquid Glass in a React app: the two layers, the setup, the settings and what each browser shows.",
};

const sections = [
  { id: "try", title: "See it on this site" },
  { id: "layers", title: "Two layers" },
  { id: "setup", title: "Setup" },
  { id: "settings", title: "Settings" },
  { id: "browsers", title: "Browsers and fallbacks" },
  { id: "rules", title: "Rules" },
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

const alwaysOnCode = `<html data-liquid-glass="water" data-glass-wallpaper="dunes"
  data-glass-lens="soft" data-glass-controls data-glass-floating>`;

const tuningCode = `:root[data-liquid-glass] {
  --lg-tint: 18%;
  --lg-blur: 12px;
  --lg-specular: 0.65;
}`;

const settings = [
  { name: "data-liquid-glass", values: "water, crystal, ice, prism", effect: "Turns the mode on with a style." },
  { name: "data-glass-wallpaper", values: "dunes, waves, dusk, aurora, mesh, mono", effect: "The picture behind the page. It follows your color." },
  { name: "data-glass-lens", values: "off, soft, strong", effect: "How much bars, menus, dialogs and controls bend." },
  { name: "data-glass-scope", values: "everything", effect: "Cards and panels turn into glass too. Without it they stay calm." },
  { name: "data-glass-controls", values: "on when present", effect: "Buttons, switches, sliders and fields in glass." },
  { name: "data-glass-floating", values: "on when present", effect: "The header and the sidebars float over the page." },
  { name: "data-glass-light", values: "on when present", effect: "A soft highlight follows the pointer." },
];

export default function DocsLiquidGlassPage() {
  return (
    <>
      <SiteHeader current="docs" sections={[]} />
      <main>
        <DocsShell current="liquid-glass" sections={sections}>
          <DocTitle title="Liquid Glass">Bars, menus and controls that bend what is behind them, in the style of iOS and macOS. Use it on one piece or on the whole app.</DocTitle>
          <DocSection id="try" title="See it on this site">
            <GlassSwitch />
            <p>
              Every material, a lab to tune it and the glass blocks are on the <TextLink href="/liquid-glass">Liquid Glass page</TextLink>.
            </p>
          </DocSection>
          <DocSection id="layers" title="Two layers">
            <p>Content stays calm and readable. Glass floats on top of it: the header, sidebars, menus, popovers, dialogs and controls. Each of them gets its own bend, sized to its shape.</p>
            <p>
              With <InlineCode>data-glass-scope=&quot;everything&quot;</InlineCode> cards and panels become glass too. Use it where there is little text.
            </p>
          </DocSection>
          <DocSection id="setup" title="Setup">
            <Steps>
              <Step title="Add the mode" code={addCommand("liquid-glass")} label="Terminal">
                It brings the CSS, the hook, the settings panel and the lenses.
              </Step>
              <Step title="Import the CSS" code={cssCode} label="app/globals.css">
                Right after the Fenix theme.
              </Step>
              <Step title="Set up the layout" code={layoutCode} label="app/layout.tsx">
                The script applies the saved mode before the page shows. The lenses give each bar and control its own bend.
              </Step>
              <Step title="Let people switch it on" code={switchCode} label="In a client component">
                Use the ready-made panel, or the hook with your own settings.
              </Step>
              <Step title="Or ship it always on" code={alwaysOnCode} label="app/layout.tsx">
                Set the attributes on the html element yourself.
              </Step>
            </Steps>
          </DocSection>
          <DocSection id="settings" title="Settings">
            <Facts
              head={["Attribute", "What it changes"]}
              rows={settings.map((item) => ({
                id: item.name,
                name: <InlineCode>{item.name}</InlineCode>,
                text: (
                  <>
                    {item.effect}
                    <span className="mt-1 block font-mono text-footnote">{item.values}</span>
                  </>
                ),
              }))}
            />
            <p>Three variables tune the tint, the blur and the highlights.</p>
            <CodeBlock code={tuningCode} label="app/globals.css" />
          </DocSection>
          <DocSection id="browsers" title="Browsers and fallbacks">
            <Bullets
              items={[
                "Chrome, Edge and other Chromium browsers bend the light for real. Safari and Firefox show the same glass with a blur.",
                "When people ask their device for less transparency, every surface turns solid.",
                "With more contrast or forced colors, surfaces turn solid and the wallpaper goes away.",
                "Text on glass is checked at 4.5:1 or more on every wallpaper. If you change the tint, check it again on your own pictures.",
              ]}
            />
          </DocSection>
          <DocSection id="rules" title="Rules">
            <GlassRules />
          </DocSection>
        </DocsShell>
      </main>
      <SiteFooter />
    </>
  );
}
