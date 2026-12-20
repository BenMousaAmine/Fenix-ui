import type { Metadata } from "next";
import { GlassBlocks } from "@/components/showcase/glass-blocks";
import { GlassBeforeAfter, GlassMaterialsCompare } from "@/components/showcase/glass-compare";
import { GlassComponents, GlassRules } from "@/components/showcase/glass-components";
import { GlassDesktop } from "@/components/showcase/glass-desktop";
import { GlassHero } from "@/components/showcase/glass-hero";
import { GlassLab } from "@/components/showcase/glass-lab";
import { GlassLenses, GlassRevealDemo } from "@/components/showcase/glass-live";
import { GlassMockups } from "@/components/showcase/glass-mockups";
import { GlassSetup } from "@/components/showcase/glass-setup";
import { Section } from "@/components/showcase/section";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Liquid Glass · Fenix UI",
  description: "Liquid Glass for React: surfaces that bend what is behind them, a lab to tune the glass, and a solid version for less transparency.",
};

const sections = [
  { id: "materials", label: "Materials" },
  { id: "compare", label: "Compare" },
  { id: "lab", label: "Lab" },
  { id: "blocks", label: "Blocks" },
  { id: "desktop", label: "Desktop" },
  { id: "components", label: "Components" },
  { id: "setup", label: "Setup" },
  { id: "rules", label: "Rules" },
] as const;

export default function GlassPage() {
  return (
    <>
      <SiteHeader current="liquid-glass" sections={sections} />
      <main>
        <GlassHero />
        <Section id="materials" eyebrow="Materials" title="Five materials, one background" description="The same wallpaper behind every material, so you can see what each one does to what is under it.">
          <GlassMaterialsCompare />
        </Section>
        <Section id="compare" eyebrow="Compare" title="From solid to liquid glass" description="The same screen twice. Drag across it to compare the solid version with the glass one.">
          <GlassBeforeAfter />
        </Section>
        <Section id="lab" eyebrow="Lab" title="Tune your glass" description="Drag the drops, bring them close to merge them and change every parameter. The code to reuse your settings is below the sliders.">
          <GlassLab />
        </Section>
        <Section id="blocks" eyebrow="Blocks" title="Glass blocks, ready to install" description="Tab bar, sidebar, Spotlight search, widgets, notifications, a formatting toolbar, a bottom sheet and a photo card. Each one installs on its own.">
          <GlassBlocks />
        </Section>
        <Section id="desktop" eyebrow="Desktop" title="A desktop made of glass" description="Menu bar, player, control center, a window and the dock: every piece is an installable block. Hover the dock to magnify the icons, or use the arrow keys.">
          <GlassDesktop />
        </Section>
        <Section id="lens" eyebrow="Lens" title="A lens you can drag" description="Move it with the mouse, with a finger or with the arrow keys when it has focus.">
          <GlassLenses />
        </Section>
        <Section id="reveal" eyebrow="Reveal" title="A drop that becomes a logo" description="The drop swells, turns into a tile and reveals the mark. With reduced motion it appears already in place.">
          <GlassRevealDemo />
        </Section>
        <Section id="components" eyebrow="Components" title="Glass components" description="Glass versions turn on with a prop. With reduced transparency they become solid on their own.">
          <GlassComponents />
        </Section>
        <Section id="mockups" eyebrow="Mockups" title="Laptop and phone" description="Real React inside, not a screenshot: here one of our templates and a glass lock screen. They follow the pointer with a slight tilt.">
          <GlassMockups />
        </Section>
        <Section id="setup" eyebrow="Setup" title="Turn it on in your project" description="Four steps to bring the Liquid Glass mode to your app, or one to ship it always on.">
          <GlassSetup />
        </Section>
        <Section id="rules" eyebrow="Rules" title="When and how to use glass" description="Glass is only beautiful if it stays readable. These rules apply across the whole system.">
          <GlassRules />
        </Section>
      </main>
      <SiteFooter />
      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">Fenix UI · liquid glass</div>
      </footer>
      <Toaster position="bottom-right" />
    </>
  );
}
