import type { Metadata } from "next";
import Link from "next/link";
import { Colors } from "@/components/showcase/colors";
import { Materials } from "@/components/showcase/materials";
import { Motion } from "@/components/showcase/motion";
import { Radius } from "@/components/showcase/radius";
import { Section } from "@/components/showcase/section";
import { Shadows } from "@/components/showcase/shadows";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { Spacing } from "@/components/showcase/spacing";
import { Typography } from "@/components/showcase/typography";

export const metadata: Metadata = {
  title: "Foundations · Docs · Fenix UI",
  description: "The colors, type, spacing, corners, shadows and motion that every Fenix UI component is built on.",
};

const sections = [
  { id: "colors", label: "Colors" },
  { id: "typography", label: "Typography" },
  { id: "spacing", label: "Spacing" },
  { id: "radius", label: "Radius" },
  { id: "shadows", label: "Shadows" },
  { id: "materials", label: "Materials" },
  { id: "springs", label: "Springs" },
] as const;

export default function FoundationsPage() {
  return (
    <>
      <SiteHeader current="docs" sections={sections} />

      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-16 pt-20">
          <p className="text-body-sm text-muted-foreground">
            <Link href="/docs" className="hover:underline">
              Docs
            </Link>{" "}
            · Foundations
          </p>
          <h1 className="mt-4 max-w-[16ch] text-display text-balance">The foundations of Fenix UI.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Colors, typography, spacing, radius, shadows, materials and springs. Everything you see comes from the tokens in{" "}
            <code className="font-mono text-body">registry/fenix-ui/tokens</code> and installs with the registry.
          </p>
        </div>

        <Section
          id="colors"
          eyebrow="Colors"
          title="Your color, across the whole system"
          description="Pick a color, grays, corners and typeface: the whole library updates live. Below are 14 scales of 12 steps in OKLCH, separate for light and dark, and the semantic roles with shadcn names."
        >
          <Colors />
        </Section>
        <Section
          id="typography"
          eyebrow="Typography"
          title="One scale, any font"
          description="Sizes have names, not numbers. Display sizes grow with the screen, interface text stays fixed. Fenix starts with Geist, and this page shows the font of the look you picked."
        >
          <Typography />
        </Section>
        <Section
          id="spacing"
          eyebrow="Spacing"
          title="A 4 px base"
          description="The Tailwind scale on a 4 px base, plus fluid gutters and section spacing."
        >
          <Spacing />
        </Section>
        <Section
          id="radius"
          eyebrow="Radius"
          title="A scale from a single value"
          description="From xs to 4xl, all derived from --radius."
        >
          <Radius />
        </Section>
        <Section
          id="shadows"
          eyebrow="Shadows"
          title="Layered shadows"
          description="Five levels, a glow for accents and an inner shadow for fields."
        >
          <Shadows />
        </Section>
        <Section
          id="materials"
          eyebrow="Materials"
          title="From solid to liquid glass"
          description="Seven materials in four families. Every level has a fallback for browsers that do not support it and for people who reduce transparency."
        >
          <Materials />
        </Section>
        <Section
          id="springs"
          eyebrow="Springs"
          title="One way to move"
          description="Eight motion tokens. Springs without bounce share the same curve: only the duration changes."
        >
          <Motion />
        </Section>
      </main>
      <SiteFooter />

      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">
          Fenix UI v0.1 · Foundations ·{" "}
          <Link href="/docs" className="underline-offset-4 hover:text-foreground hover:underline">
            Back to the docs
          </Link>
        </div>
      </footer>
    </>
  );
}
