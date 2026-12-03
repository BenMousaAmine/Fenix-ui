import type { Metadata } from "next";
import { Preview } from "@/components/showcase/colors";
import { Code, DocHeader, DocsShell, DocSection, InlineCode, NextLinks } from "@/components/showcase/docs";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { ThemePanel } from "@/registry/fenix-ui/components/theme-customizer";

export const metadata: Metadata = {
  title: "Theming · Docs · Fenix UI",
};

export default function DocsThemingPage() {
  return (
    <>
      <SiteHeader current="docs" sections={[]} />
      <main>
        <DocsShell current="theming">
          <DocHeader eyebrow="Docs · Customize" title="Theming" lead="One color, a gray family, a corner radius and a font are enough to make the whole library yours. Everything else is derived from them." />
          <DocSection id="try" title="Try it here">
            <p>The panel changes this whole site live and remembers your choice in this browser. When you like it, copy the CSS.</p>
            <div className="grid items-start gap-4 xl:grid-cols-[20rem_minmax(0,1fr)]">
              <div className="rounded-3xl border border-border bg-card p-5">
                <ThemePanel />
              </div>
              <div className="xl:sticky xl:top-24">
                <Preview />
              </div>
            </div>
          </DocSection>
          <DocSection id="tokens" title="How the tokens work">
            <p>
              Fenix UI has <strong>14 color scales of 12 steps</strong> in OKLCH, separate for light and dark. On top of them sit the semantic roles with the shadcn names, such as <InlineCode>--background</InlineCode>, <InlineCode>--primary</InlineCode> and <InlineCode>--muted-foreground</InlineCode>. Components only use the roles, so changing a scale changes every component.
            </p>
            <p>
              Dark mode is a <InlineCode>.dark</InlineCode> class on the html element, set by next-themes. Each scale has its own dark values, tuned for contrast instead of simply inverted.
            </p>
          </DocSection>
          <DocSection id="export" title="Use your theme in a project">
            <p>
              <strong>Copy theme CSS</strong> in the panel gives you a block of variables. Paste it after the Fenix UI tokens in your global CSS.
            </p>
            <Code label="app/globals.css">{`@import "tailwindcss";
@import "../styles/fenix/index.css";

:root {
  --fenix-blue-9: oklch(0.56 0.24 305);
  --radius: 0.875rem;
}`}</Code>
            <p>
              To let people pick their own theme inside your app, install the panel with <InlineCode>npx shadcn add @fenix-ui/theme-customizer</InlineCode> and render <InlineCode>ThemeScript</InlineCode> in the head so the saved theme applies before the first paint.
            </p>
          </DocSection>
          <DocSection id="next" title="Next steps">
            <NextLinks
              links={[
                { href: "/docs/foundations", title: "Foundations", text: "Every scale, size and spring, live." },
                { href: "/docs/liquid-glass", title: "Liquid Glass", text: "Glass that follows your theme color." },
              ]}
            />
          </DocSection>
        </DocsShell>
      </main>
      <SiteFooter />
    </>
  );
}
