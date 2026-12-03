import type { Metadata } from "next";
import { Callout, Code, DocHeader, DocsShell, DocSection, InlineCode, NextLinks, Step, Steps } from "@/components/showcase/docs";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";

export const metadata: Metadata = {
  title: "Installation · Docs · Fenix UI",
};

export default function DocsInstallationPage() {
  return (
    <>
      <SiteHeader current="docs" sections={[]} />
      <main>
        <DocsShell current="installation">
          <DocHeader eyebrow="Docs · Getting started" title="Installation" lead="Add the Fenix UI registry to a Next.js app, install the base once, then add any component, block or template by name." />
          <Callout tone="warning" title="The public registry is not published yet">
            Fenix UI runs locally for now. The registry address below is a placeholder: until it goes live, run this site and point the registry at its <InlineCode>/r</InlineCode> folder.
          </Callout>
          <DocSection id="requirements" title="Requirements">
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>Next.js 16 with the App Router and React 19</li>
              <li>Tailwind CSS 4</li>
              <li>TypeScript and the shadcn CLI 4</li>
            </ul>
          </DocSection>
          <DocSection id="setup" title="Setup">
            <Steps>
              <Step title="Add the registry">
                <p>
                  In <InlineCode>components.json</InlineCode>, add Fenix UI next to your other registries.
                </p>
                <Code label="components.json">{`{
  "registries": {
    "@fenix-ui": "https://REGISTRY_HOST/r/{name}.json"
  }
}`}</Code>
              </Step>
              <Step title="Install the base">
                <p>The base brings the tokens, the utilities, the motion springs, the refraction helpers, the lens filter and the theme toggle.</p>
                <Code label="Terminal">npx shadcn add @fenix-ui/base</Code>
              </Step>
              <Step title="Import the tokens">
                <p>Right after Tailwind in your global CSS.</p>
                <Code label="app/globals.css">{`@import "tailwindcss";
@import "../styles/fenix/index.css";`}</Code>
              </Step>
              <Step title="Load the fonts">
                <p>
                  Fenix UI uses Geist and Geist Mono through the <InlineCode>--font-geist-sans</InlineCode> and <InlineCode>--font-geist-mono</InlineCode> variables.
                </p>
                <Code label="app/layout.tsx">{`import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });`}</Code>
              </Step>
              <Step title="Wire the layout">
                <p>
                  next-themes switches light and dark with a class. <InlineCode>LensFilter</InlineCode> enables the liquid materials. <InlineCode>ThemeScript</InlineCode> is optional: it applies a saved theme before the first paint.
                </p>
                <Code label="app/layout.tsx">{`<html lang="en" className={\`\${geistSans.variable} \${geistMono.variable}\`} suppressHydrationWarning>
  <head>
    <ThemeScript />
  </head>
  <body className="font-sans antialiased">
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
      <LensFilter />
    </ThemeProvider>
  </body>
</html>`}</Code>
              </Step>
              <Step title="Add what you need">
                <p>
                  Every item installs with its dependencies. Use the name shown next to it in the library, for example <InlineCode>dialog</InlineCode>, <InlineCode>pricing-table</InlineCode> or <InlineCode>template-store</InlineCode>.
                </p>
                <Code label="Terminal">npx shadcn add @fenix-ui/dialog @fenix-ui/pricing-table</Code>
              </Step>
            </Steps>
          </DocSection>
          <DocSection id="next" title="Next steps">
            <NextLinks
              links={[
                { href: "/docs/theming", title: "Theming", text: "Set your color, grays, corners and font." },
                { href: "/docs/liquid-glass", title: "Liquid Glass", text: "Add the glass mode to your app." },
              ]}
            />
          </DocSection>
        </DocsShell>
      </main>
      <SiteFooter />
    </>
  );
}
