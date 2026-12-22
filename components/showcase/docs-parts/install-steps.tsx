"use client";

import { useState } from "react";
import { InlineCode, Step, Steps } from "@/components/showcase/docs-prose";
import { commands } from "@/components/showcase/site-links";
import { Alert, AlertDescription, AlertTitle } from "@/registry/fenix-ui/ui/alert";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type Start = "new" | "existing";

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
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={\`\${geistSans.variable} \${geistMono.variable}\`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <MotionProvider>{children}</MotionProvider>
          <LensFilter />
        </ThemeProvider>
      </body>
    </html>
  );
}`;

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

export function InstallSteps() {
  const [start, setStart] = useState<Start>("new");
  const fresh = start === "new";
  return (
    <>
      <StartChoice start={start} onStart={setStart} />
      {!fresh && <OverwriteWarning />}
      <Steps>
        {fresh && <NewProjectSteps />}
        <Step title="Connect the library" code={commands.registry} label="Terminal">
          This adds one line to <InlineCode>components.json</InlineCode>.
        </Step>
        <Step title="Add the base and a first piece" code={commands.base} label="Terminal">
          The base brings colors, type, corners and motion. <InlineCode>--overwrite</InlineCode> lets Fenix replace the two files that shadcn creates.
        </Step>
        <Step title="Use the Fenix theme" code={globalsCss} label="app/globals.css">
          {fresh ? "Replace the whole file with this." : "Keep your own rules, but delete the :root, .dark and @theme blocks that shadcn wrote, or they win over Fenix."}
        </Step>
        <Step title="Set up the layout" code={layoutCode} label="app/layout.tsx">
          Fonts, light and dark, less motion for people who ask for it, and the filter that glass needs.
        </Step>
      </Steps>
    </>
  );
}
