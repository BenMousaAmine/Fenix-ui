"use client";

import { CodeBlock } from "@/components/showcase/copy";
import { InlineCode } from "@/components/showcase/docs-prose";
import { exportCss, fontById } from "@/components/showcase/look/looks";
import { useLook } from "@/components/showcase/look/look-provider";

const fixedWeights: Record<string, string> = { "Zilla Slab": ', weight: ["400", "500", "600"]' };

function fontCode(family: string): string {
  const loader = family.replaceAll(" ", "_");
  return `import { ${loader} } from "next/font/google";

const brand = ${loader}({ variable: "--font-brand", subsets: ["latin"]${fixedWeights[family] ?? ""} });

<html className={brand.variable}>`;
}

function ThemeCode() {
  const { settings } = useLook();
  return <CodeBlock code={exportCss(settings)} label="app/globals.css" className="[&_pre]:max-h-80" />;
}

function FontCode() {
  const { settings } = useLook();
  const font = fontById(settings.font);
  return (
    <>
      <p>
        Load it with <InlineCode>next/font</InlineCode> and point <InlineCode>--fenix-font-sans</InlineCode> to it. This is the code for {font.family}.
      </p>
      <CodeBlock code={fontCode(font.family)} label="app/layout.tsx" />
      <CodeBlock code={`:root,\nbody {\n  --fenix-font-sans: var(--font-brand), ${font.fallback};\n}`} label="app/globals.css" />
    </>
  );
}

export { FontCode, ThemeCode };
