"use client";

import { useState } from "react";
import { DocsShell } from "@/components/docs/docs-shell";
import { DocSection, DocTitle, Inline, Step, Steps, TextLink } from "@/components/docs/prose";
import { CodeBlock } from "@/components/site/copy";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { addCommand, commands } from "@/lib/library";

type Start = "new" | "existing";

const sections = [
  { id: "before", title: "Before you start" },
  { id: "steps", title: "Steps" },
  { id: "check", title: "Check that it works" },
  { id: "trouble", title: "If something looks wrong" },
];

const globalsCss = `@import "tailwindcss";
@import "../styles/fenix/index.css";

@custom-variant dark (&:is(.dark *));

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  body {
    @apply bg-background text-foreground;
  }
}`;

const layoutCode = `import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { LensFilter } from "@/components/lens-filter";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={\`\${geistSans.variable} \${geistMono.variable}\`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          <LensFilter />
        </ThemeProvider>
      </body>
    </html>
  );
}`;

const pageCode = `import { Button } from "@/components/ui/button";

export default function Page() {
  return <Button>It works</Button>;
}`;

const troubles = [
  { question: "The command stops and asks to overwrite utils.ts", answer: <>Answer yes, or run it again with <Inline>--overwrite</Inline>. The shadcn setup writes its own <Inline>utils.ts</Inline> and <Inline>button.tsx</Inline>, and Fenix needs its versions.</> },
  { question: "Colors are still the gray ones from shadcn", answer: <>The <Inline>:root</Inline> and <Inline>.dark</Inline> blocks that shadcn wrote come after the Fenix import and win over it. Delete them from <Inline>globals.css</Inline>.</> },
  { question: "Text shows in the wrong font", answer: <>Fenix reads <Inline>--font-geist-sans</Inline>. Check that the layout sets it on the html element, or <TextLink href="#docs-theming">use your own font</TextLink>.</> },
  { question: "Glass looks blurred but does not bend what is behind it", answer: <>Real bending works in Chrome, Edge and other Chromium browsers. In those, check that <Inline>LensFilter</Inline> is in the layout. Safari and Firefox always show the blur.</> },
];

function StartChoice({ start, onStart }: { start: Start; onStart: (start: Start) => void }) {
  return (
    <SegmentedControl value={start} onValueChange={onStart} aria-label="Your project">
      <SegmentedControlItem value="new">New project</SegmentedControlItem>
      <SegmentedControlItem value="existing">Already using shadcn</SegmentedControlItem>
    </SegmentedControl>
  );
}

function OverwriteWarning() {
  return (
    <Alert tone="warning">
      <AlertTitle>Commit your work before step 2</AlertTitle>
      <AlertDescription>The command replaces your utils.ts and button.tsx. With a commit in place you can compare them and bring back your changes.</AlertDescription>
    </Alert>
  );
}

function NewProjectSteps() {
  return (
    <Step title="Create the app and set up shadcn" code={`npx create-next-app@latest my-app --tailwind --ts --app\ncd my-app\n${commands.init}`} label="Terminal">
      Skip the first line if the app already exists.
    </Step>
  );
}

export function Installation() {
  const [start, setStart] = useState<Start>("new");
  const fresh = start === "new";
  return (
    <DocsShell route="docs-installation" sections={sections}>
      <DocTitle title="Installation">Connect the library once, set the theme, then add pieces by name. It takes a few minutes.</DocTitle>
      <DocSection id="before" title="Before you start">
        <p>You need Next.js 16 with the App Router, React 19, Tailwind CSS 4 and TypeScript. These steps were checked from an empty folder on 20 December 2026 with Next.js 16.5 and shadcn 4.24.</p>
      </DocSection>
      <DocSection id="steps" title="Steps">
        <StartChoice start={start} onStart={setStart} />
        {!fresh && <OverwriteWarning />}
        <div className="pl-4 pt-2">
          <Steps>
            {fresh && <NewProjectSteps />}
            <Step title="Connect the library" code={commands.registry} label="Terminal">
              This adds one line to <Inline>components.json</Inline>.
            </Step>
            <Step title="Add the base and a first piece" code={commands.base} label="Terminal">
              The base brings colors, type, corners and motion. <Inline>--overwrite</Inline> lets Fenix replace the two files that shadcn creates.
            </Step>
            <Step title="Use the Fenix theme" code={globalsCss} label="app/globals.css">
              {fresh ? "Replace the whole file with this." : "Keep your own rules, but delete the :root, .dark and @theme blocks that shadcn wrote, or they win over Fenix."}
            </Step>
            <Step title="Set up the layout" code={layoutCode} label="app/layout.tsx">
              Fonts, light and dark, and the filter that glass needs.
            </Step>
          </Steps>
        </div>
      </DocSection>
      <DocSection id="check" title="Check that it works">
        <p>
          Put a button on the first page and run <Inline>npm run dev</Inline>. You should see a filled button in your primary color that sinks a little when pressed.
        </p>
        <CodeBlock code={pageCode} label="app/page.tsx" />
        <p>
          From here, every piece is one command away, such as <Inline>{addCommand("date-picker")}</Inline>.
        </p>
      </DocSection>
      <DocSection id="trouble" title="If something looks wrong">
        <Accordion>
          {troubles.map((trouble) => (
            <AccordionItem key={trouble.question} value={trouble.question}>
              <AccordionTrigger className="min-h-11 text-body">{trouble.question}</AccordionTrigger>
              <AccordionContent className="max-w-[64ch] text-body">{trouble.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </DocSection>
    </DocsShell>
  );
}
