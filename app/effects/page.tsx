import type { Metadata } from "next";
import { EffectsBackgrounds } from "@/components/showcase/effects-backgrounds";
import { EffectsBackgroundsMore } from "@/components/showcase/effects-backgrounds-more";
import { EffectsButtons } from "@/components/showcase/effects-buttons";
import { EffectsCards } from "@/components/showcase/effects-cards";
import { EffectsCardsMore } from "@/components/showcase/effects-cards-more";
import { EffectsFilters } from "@/components/showcase/effects-filters";
import { EffectsLoaders } from "@/components/showcase/effects-loaders";
import { EffectsMicro } from "@/components/showcase/effects-micro";
import { EffectsMotion } from "@/components/showcase/effects-motion";
import { EffectsScroll } from "@/components/showcase/effects-scroll";
import { EffectsScrollMore } from "@/components/showcase/effects-scroll-more";
import { EffectsText } from "@/components/showcase/effects-text";
import { EffectsTextMore } from "@/components/showcase/effects-text-more";
import { Section } from "@/components/showcase/section";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Effects · Fenix UI",
  description: "124 React effects: shaders, backgrounds, text and pointer effects that stop when motion is reduced.",
};

const sections = [
  { id: "pointer", label: "Pointer" },
  { id: "motion", label: "Motion" },
  { id: "backgrounds", label: "Backgrounds" },
  { id: "text", label: "Text" },
  { id: "scroll", label: "Cursor and scroll" },
  { id: "filters", label: "Filters" },
  { id: "micro", label: "Micro-interactions" },
  { id: "buttons", label: "Buttons" },
  { id: "loaders", label: "Loaders" },
] as const;

export default function EffectsPage() {
  return (
    <>
      <SiteHeader current="effects" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <p className="text-body-sm text-muted-foreground">Fenix UI · 124 effects, 6 loaders</p>
          <h1 className="mt-4 max-w-[18ch] text-display text-balance">Cards that respond, backgrounds that live.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Every effect uses Fenix springs and stops when motion is reduced. Loops drawn on a canvas or with a shader also pause when they leave the screen.
          </p>
        </div>
        <Section id="pointer" eyebrow="Pointer" title="Cards that follow the cursor" description="Light, borders, tilt and reflections. On phones they react to touch.">
          <EffectsCards />
        </Section>
        <Section id="motion" eyebrow="Motion" title="Cards that flip, stack and drag" description="Gestures with real velocity, stacks with depth, endless scrolling and entrances on scroll.">
          <div className="flex flex-col gap-12">
            <EffectsMotion />
            <EffectsCardsMore />
          </div>
        </Section>
        <Section id="backgrounds" eyebrow="Backgrounds" title="Gradients, shaders, particles and light" description="From pure CSS to WebGL. Shaders show a static gradient until they are ready.">
          <div className="flex flex-col gap-12">
            <EffectsBackgrounds />
            <EffectsBackgroundsMore />
          </div>
        </Section>
        <Section id="text" eyebrow="Text" title="Text that enters, morphs and reacts" description="Every effect keeps the full, readable text for screen readers, even when it is split into letters.">
          <div className="flex flex-col gap-12">
            <EffectsText />
            <EffectsTextMore />
          </div>
        </Section>
        <Section id="scroll" eyebrow="Cursor and scroll" title="Cursor, scroll and page transitions" description="Cursor effects turn off on touch. Smooth scroll and loaders only run where you mount them.">
          <div className="flex flex-col gap-12">
            <EffectsScroll />
            <EffectsScrollMore />
          </div>
        </Section>
        <Section id="filters" eyebrow="Filters" title="Dithering, ASCII, pixels, fluted glass, gooey and motion blur" description="SVG filters, canvas and shaders. Dithering and ASCII pause when off screen.">
          <EffectsFilters />
        </Section>
        <Section id="micro" eyebrow="Micro-interactions" title="Small gestures that make the difference" description="Rolling numbers, buttons with states, slide to confirm, islands that change shape and popovers that grow from their button. All usable from the keyboard.">
          <EffectsMicro />
        </Section>
        <Section id="buttons" eyebrow="Buttons and blur" title="Special buttons and progressive blur" description="Five buttons for the most important calls to action and a blur that slowly rises toward the edge.">
          <EffectsButtons />
        </Section>
        <Section id="loaders" eyebrow="Loaders" title="Loaders that say what is being prepared" description="One for each kind of product, for the wait that matters. Plain CSS, so they keep moving while the page is still loading its code.">
          <EffectsLoaders />
        </Section>
      </main>
      <SiteFooter />
      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">Fenix UI · effects</div>
      </footer>
      <Toaster position="bottom-right" />
    </>
  );
}
