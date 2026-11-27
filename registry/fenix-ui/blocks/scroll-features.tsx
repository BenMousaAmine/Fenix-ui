"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ProductMock } from "@/registry/fenix-ui/blocks/product-mock";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { ScrollStory } from "@/registry/fenix-ui/effects/scroll-story";

type ScrollFeature = { id: string; title: string; text: string; media: ReactNode };

type ScrollFeaturesProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  steps?: ReadonlyArray<ScrollFeature>;
  className?: string;
};

function MediaFrame({ children, hue }: { children: ReactNode; hue: number }) {
  return (
    <div className="flex size-full items-center justify-center p-8" style={{ background: `radial-gradient(120% 90% at 0% 0%, oklch(0.75 0.14 ${hue} / 0.35), transparent 60%), var(--muted)` }}>
      {children}
    </div>
  );
}

const defaultSteps: ReadonlyArray<ScrollFeature> = [
  { id: "raccogli", title: "Raccogli i dati da ogni canale", text: "Negozio online, punto vendita e marketplace confluiscono in un'unica tabella, aggiornata ogni minuto.", media: <MediaFrame hue={262}><ProductMock variant="table" /></MediaFrame> },
  { id: "capisci", title: "Capisci cosa sta succedendo", text: "Grafici e segmenti ti mostrano chi compra, cosa e quando, senza scrivere una formula.", media: <MediaFrame hue={200}><ProductMock variant="dashboard" /></MediaFrame> },
  { id: "agisci", title: "Agisci prima dei concorrenti", text: "Campagne e promozioni partono da sole quando un cliente cambia comportamento.", media: <MediaFrame hue={320}><ProductMock variant="editor" /></MediaFrame> },
];

function ScrollFeatures({
  eyebrow = "Dal dato all'azione",
  title = "Tre passi, zero fogli di calcolo",
  description = "Scorri per vedere come lavora un team che usa Fenix ogni giorno.",
  steps = defaultSteps,
  className,
}: ScrollFeaturesProps) {
  return (
    <section data-slot="scroll-features" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="start" />
        <ScrollStory steps={steps} className="mt-8" />
      </BlockContainer>
    </section>
  );
}

export { ScrollFeatures };
