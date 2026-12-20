"use client";

import { DocsShell } from "@/components/docs/docs-shell";
import { DocSection, DocTitle, Facts, Inline } from "@/components/docs/prose";
import { useLook } from "@/components/look/look-provider";
import { CodeBlock } from "@/components/site/copy";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { addCommand } from "@/lib/library";
import { exportCss, fontById } from "@/lib/looks";

const sections = [
  { id: "try", title: "Try it here" },
  { id: "yours", title: "Your theme, as code" },
  { id: "font", title: "Use your own font" },
  { id: "tokens", title: "How colors work" },
  { id: "people", title: "Let people choose" },
];

const loaderNames: Record<string, string> = { "Zilla Slab": "Zilla_Slab", "Schibsted Grotesk": "Schibsted_Grotesk" };

const weights: Record<string, string> = { "Zilla Slab": ', weight: ["400", "500", "600"]' };

function fontCode(family: string): string {
  const loader = loaderNames[family] ?? family;
  return `import { ${loader} } from "next/font/google";

const brand = ${loader}({ variable: "--font-brand", subsets: ["latin"]${weights[family] ?? ""} });

<html className={brand.variable}>`;
}

function Sample() {
  return (
    <div className="grid gap-5 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2">
      <div className="flex flex-col items-start gap-3">
        <p className="text-title">Friday, 7 tables left</p>
        <p className="text-body-sm text-muted-foreground">The kitchen closes at 22:30.</p>
        <div className="flex flex-wrap gap-2">
          <Button>Book a table</Button>
          <Button variant="outline">See the menu</Button>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <Input defaultValue="4 people" aria-label="Guests" />
        <Progress value={68} aria-label="Tables taken" />
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-body-sm">
            <Switch defaultChecked aria-label="Outside" />
            Outside
          </span>
          <Badge>Open now</Badge>
        </div>
      </div>
    </div>
  );
}

export function Theming({ panelOpen, onOpenPanel }: { panelOpen: boolean; onOpenPanel: () => void }) {
  const { settings } = useLook();
  const font = fontById(settings.font);
  return (
    <DocsShell route="docs-theming" sections={sections}>
      <DocTitle title="Theming">A color, a family of grays, the corners and a font. Everything else is worked out from those four.</DocTitle>
      <DocSection id="try" title="Try it here">
        <p>Change the look and watch this sample, and the whole site, follow. Your choice stays in this browser.</p>
        <Sample />
        {!panelOpen && (
          <Button variant="outline" className="w-fit max-xl:hidden" onClick={onOpenPanel}>
            Open the look panel
          </Button>
        )}
        <p className="text-body-sm text-muted-foreground xl:hidden">Open Look at the top of the page.</p>
      </DocSection>
      <DocSection id="yours" title="Your theme, as code">
        <p>
          This is the look you are wearing now. Paste it in <Inline>app/globals.css</Inline>, after the Fenix import.
        </p>
        <CodeBlock code={exportCss(settings)} label="app/globals.css" className="[&_pre]:max-h-80" />
      </DocSection>
      <DocSection id="font" title="Use your own font">
        <p>
          Load it with <Inline>next/font</Inline> and point <Inline>--fenix-font-sans</Inline> to it. This is the code for {font.family}.
        </p>
        <CodeBlock code={fontCode(font.family)} label="app/layout.tsx" />
        <CodeBlock code={`:root,\nbody {\n  --fenix-font-sans: var(--font-brand), ${font.fallback};\n}`} label="app/globals.css" />
      </DocSection>
      <DocSection id="tokens" title="How colors work">
        <p>Pieces never name a color. They ask for a role, and the role points to a step of a scale. Every scale has its own values for dark, tuned for contrast and not simply inverted.</p>
        <Facts
          head={["Role", "Used for"]}
          rows={[
            [<Inline key="1">bg-primary</Inline>, "The main action and what is selected"],
            [<Inline key="2">bg-card</Inline>, "Surfaces that hold content"],
            [<Inline key="3">text-muted-foreground</Inline>, "Explanations, dates, secondary text"],
            [<Inline key="4">border-border</Inline>, "Lines between things"],
            [<Inline key="5">bg-success-soft, bg-warning-soft, bg-danger-soft</Inline>, "Status, always next to words"],
          ]}
        />
      </DocSection>
      <DocSection id="people" title="Let people choose">
        <p>To offer a theme panel inside your own app, add the ready-made one. It remembers the choice and applies it before the page shows.</p>
        <CodeBlock code={addCommand("theme-customizer")} label="Terminal" />
      </DocSection>
    </DocsShell>
  );
}
