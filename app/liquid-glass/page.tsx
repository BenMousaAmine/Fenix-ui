import type { Metadata } from "next";
import { GlassComponents, GlassRules } from "@/components/showcase/glass-components";
import { GlassDesktop } from "@/components/showcase/glass-desktop";
import { GlassLab } from "@/components/showcase/glass-lab";
import { GlassLenses, GlassRevealDemo } from "@/components/showcase/glass-live";
import { GlassMockups } from "@/components/showcase/glass-mockups";
import { Section } from "@/components/showcase/section";
import { SiteHeader } from "@/components/showcase/site-header";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Liquid Glass · Fenix UI",
};

const sections = [
  { id: "lab", label: "Lab" },
  { id: "lens", label: "Lens" },
  { id: "reveal", label: "Reveal" },
  { id: "components", label: "Components" },
  { id: "desktop", label: "Desktop" },
  { id: "mockups", label: "Mockups" },
  { id: "rules", label: "Rules" },
] as const;

export default function GlassPage() {
  return (
    <>
      <SiteHeader current="liquid-glass" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · liquid glass</p>
          <h1 className="mt-4 max-w-[18ch] text-display text-balance">Glass that bends light.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Real refraction at the edge, color dispersion, highlights and drops that merge. Computed in house, with fallbacks for every browser and for people who prefer less transparency.
          </p>
        </div>
        <Section id="lab" eyebrow="01 · Lab" title="Tune your glass" description="Drag the drops, bring them close to merge them and change every parameter. The code to reuse your settings is below the sliders.">
          <GlassLab />
        </Section>
        <Section id="lens" eyebrow="02 · Lens" title="A lens you can drag" description="Move it with the mouse, with a finger or with the arrow keys when it has focus.">
          <GlassLenses />
        </Section>
        <Section id="reveal" eyebrow="03 · Reveal" title="A drop that becomes a logo" description="The drop swells, turns into a tile and reveals the mark. With reduced motion it appears already in place.">
          <GlassRevealDemo />
        </Section>
        <Section id="components" eyebrow="04 · Components" title="Glass components" description="Glass versions turn on with a prop. With reduced transparency they become solid on their own.">
          <GlassComponents />
        </Section>
        <Section id="desktop" eyebrow="05 · Desktop" title="A desktop made of glass" description="Menu bar, player, control center, a window and the dock: every piece is an installable block. Hover the dock to magnify the icons, or use the arrow keys.">
          <GlassDesktop />
        </Section>
        <Section id="mockups" eyebrow="06 · Mockups" title="Laptop and phone" description="Real React inside, not a screenshot: here one of our templates and a glass lock screen. They follow the pointer with a slight tilt.">
          <GlassMockups />
        </Section>
        <Section id="rules" eyebrow="07 · Rules" title="When and how to use glass" description="Glass is only beautiful if it stays readable. These rules apply across the whole system.">
          <GlassRules />
        </Section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">Fenix UI · liquid glass</div>
      </footer>
      <Toaster position="bottom-right" />
    </>
  );
}
