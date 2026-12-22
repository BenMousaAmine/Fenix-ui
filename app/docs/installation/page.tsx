import type { Metadata } from "next";
import { CodeBlock } from "@/components/showcase/copy";
import { DocsShell } from "@/components/showcase/docs";
import { DocSection, DocTitle, InlineCode } from "@/components/showcase/docs-prose";
import { InstallSteps } from "@/components/showcase/docs-parts/install-steps";
import { InstallTroubles } from "@/components/showcase/docs-parts/install-troubles";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { addCommand } from "@/components/showcase/site-links";

export const metadata: Metadata = {
  title: "Installation · Docs · Fenix UI",
  description: "Add Fenix UI to a Next.js app with Tailwind CSS 4 and shadcn: connect the registry, set the theme and add the first component.",
};

const sections = [
  { id: "before", title: "Before you start" },
  { id: "steps", title: "Steps" },
  { id: "check", title: "Check that it works" },
  { id: "trouble", title: "If something looks wrong" },
];

const pageCode = `import { Button } from "@/components/ui/button";

export default function Page() {
  return <Button>It works</Button>;
}`;

export default function DocsInstallationPage() {
  return (
    <>
      <SiteHeader current="docs" sections={[]} />
      <main>
        <DocsShell current="installation" sections={sections}>
          <DocTitle title="Installation">Connect the library once, set the theme, then add pieces by name. It takes a few minutes.</DocTitle>
          <DocSection id="before" title="Before you start">
            <p>You need Next.js 16 with the App Router, React 19, Tailwind CSS 4 and TypeScript. The install commands were checked from an empty folder on 20 December 2026 with Next.js 16.5 and shadcn 4.24; the layout file has been updated since then.</p>
          </DocSection>
          <DocSection id="steps" title="Steps">
            <InstallSteps />
          </DocSection>
          <DocSection id="check" title="Check that it works">
            <p>
              Put a button on the first page and run <InlineCode>npm run dev</InlineCode>. You should see a filled button in your primary color that sinks a little when pressed. Until you set a theme, that color is the Fenix blue.
            </p>
            <CodeBlock code={pageCode} label="app/page.tsx" />
            <p>From here, every piece is one command away. Its name is written next to it in the library.</p>
            <CodeBlock code={addCommand("date-picker", "pricing-table")} label="Terminal" />
          </DocSection>
          <DocSection id="trouble" title="If something looks wrong">
            <InstallTroubles />
          </DocSection>
        </DocsShell>
      </main>
      <SiteFooter />
    </>
  );
}
