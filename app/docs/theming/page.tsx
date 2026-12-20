import type { Metadata } from "next";
import { CodeBlock } from "@/components/showcase/copy";
import { DocsShell } from "@/components/showcase/docs";
import { FontCode, ThemeCode } from "@/components/showcase/docs-parts/theme-code";
import { ThemeSample } from "@/components/showcase/docs-parts/theme-sample";
import { DocSection, DocTitle, Facts, InlineCode, TextLink } from "@/components/showcase/docs-prose";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { addCommand } from "@/components/showcase/site-links";

export const metadata: Metadata = {
  title: "Theming · Docs · Fenix UI",
  description: "Change color, corners, grays and font of every Fenix UI component with one block of CSS variables, in light and dark mode.",
};

const sections = [
  { id: "try", title: "Try it here" },
  { id: "yours", title: "Your theme, as code" },
  { id: "font", title: "Use your own font" },
  { id: "tokens", title: "How colors work" },
  { id: "people", title: "Let people choose" },
];

export default function DocsThemingPage() {
  return (
    <>
      <SiteHeader current="docs" sections={[]} />
      <main>
        <DocsShell current="theming" sections={sections}>
          <DocTitle title="Theming">A color, a family of grays, the corners and a font. Everything else is worked out from those four.</DocTitle>
          <DocSection id="try" title="Try it here">
            <p>Change the look and watch this sample, and the whole site, follow. Your choice stays in this browser.</p>
            <ThemeSample />
          </DocSection>
          <DocSection id="yours" title="Your theme, as code">
            <p>
              This is the look you are wearing now. Paste it in <InlineCode>app/globals.css</InlineCode>, after the Fenix import. Without it, Fenix is blue, with cool grays and Geist.
            </p>
            <ThemeCode />
          </DocSection>
          <DocSection id="font" title="Use your own font">
            <FontCode />
          </DocSection>
          <DocSection id="tokens" title="How colors work">
            <p>
              Fenix has 14 color scales of 12 steps in OKLCH, shown live in the <TextLink href="/docs/foundations#colors">foundations</TextLink>. Pieces never name a step. They ask for a role, with the same names shadcn uses, and the role points to a step.
            </p>
            <p>
              Dark is a <InlineCode>.dark</InlineCode> class on the html element. Every scale has its own values for it, tuned for contrast and not simply inverted.
            </p>
            <Facts
              head={["Role", "Used for"]}
              rows={[
                { id: "primary", name: <InlineCode>bg-primary</InlineCode>, text: "The main action and what is selected" },
                { id: "card", name: <InlineCode>bg-card</InlineCode>, text: "Surfaces that hold content" },
                { id: "muted", name: <InlineCode>text-muted-foreground</InlineCode>, text: "Explanations, dates, secondary text" },
                { id: "border", name: <InlineCode>border-border</InlineCode>, text: "Lines between things" },
                { id: "status", name: <InlineCode>bg-success-soft</InlineCode>, text: "Good news. Warning and danger have the same pair of background and text" },
              ]}
            />
          </DocSection>
          <DocSection id="people" title="Let people choose">
            <p>
              To offer a theme panel inside your own app, add the ready-made one. Put <InlineCode>ThemeScript</InlineCode> in the head, so the saved theme applies before the page shows.
            </p>
            <CodeBlock code={addCommand("theme-customizer")} label="Terminal" />
          </DocSection>
        </DocsShell>
      </main>
      <SiteFooter />
    </>
  );
}
