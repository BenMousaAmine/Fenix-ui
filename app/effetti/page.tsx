import type { Metadata } from "next";
import { EffectsBackgrounds } from "@/components/showcase/effects-backgrounds";
import { EffectsBackgroundsMore } from "@/components/showcase/effects-backgrounds-more";
import { EffectsButtons } from "@/components/showcase/effects-buttons";
import { EffectsCards } from "@/components/showcase/effects-cards";
import { EffectsCardsMore } from "@/components/showcase/effects-cards-more";
import { EffectsFilters } from "@/components/showcase/effects-filters";
import { EffectsMicro } from "@/components/showcase/effects-micro";
import { EffectsMotion } from "@/components/showcase/effects-motion";
import { EffectsScroll } from "@/components/showcase/effects-scroll";
import { EffectsScrollMore } from "@/components/showcase/effects-scroll-more";
import { EffectsText } from "@/components/showcase/effects-text";
import { EffectsTextMore } from "@/components/showcase/effects-text-more";
import { Section } from "@/components/showcase/section";
import { SiteHeader } from "@/components/showcase/site-header";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Effetti · Fenix UI",
};

const sections = [
  { id: "puntatore", label: "Puntatore" },
  { id: "movimento", label: "Movimento" },
  { id: "sfondi", label: "Sfondi" },
  { id: "testo", label: "Testo" },
  { id: "scroll", label: "Cursore e scroll" },
  { id: "filtri", label: "Filtri" },
  { id: "micro", label: "Micro-interazioni" },
  { id: "pulsanti", label: "Pulsanti" },
] as const;

export default function EffectsPage() {
  return (
    <>
      <SiteHeader current="effetti" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · ondata 3 · 84 effetti</p>
          <h1 className="mt-4 max-w-[18ch] text-display text-balance">Card che rispondono, sfondi che vivono.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Ogni effetto usa le molle Fenix, si ferma con il movimento ridotto e si mette in pausa quando esce dallo schermo.
          </p>
        </div>
        <Section id="puntatore" eyebrow="01 · Puntatore" title="Card che seguono il cursore" description="Luce, bordi, inclinazione e riflessi. Su telefono reagiscono al tocco.">
          <EffectsCards />
        </Section>
        <Section id="movimento" eyebrow="02 · Movimento" title="Card che si girano, si impilano e si trascinano" description="Gesture con la loro velocità, pile in profondità, scorrimento continuo ed entrate allo scroll.">
          <div className="flex flex-col gap-12">
            <EffectsMotion />
            <EffectsCardsMore />
          </div>
        </Section>
        <Section id="sfondi" eyebrow="03 · Sfondi" title="Gradienti, shader, particelle e luce" description="Dal CSS puro al WebGL. Gli shader mostrano un gradiente statico finché non sono pronti.">
          <div className="flex flex-col gap-12">
            <EffectsBackgrounds />
            <EffectsBackgroundsMore />
          </div>
        </Section>
        <Section id="testo" eyebrow="04 · Testo" title="Testo che entra, si trasforma e reagisce" description="Ogni effetto lascia agli screen reader il testo completo e leggibile, anche quando è spezzato in lettere.">
          <div className="flex flex-col gap-12">
            <EffectsText />
            <EffectsTextMore />
          </div>
        </Section>
        <Section id="scroll" eyebrow="05 · Cursore e scroll" title="Cursore, scroll e cambi di pagina" description="Gli effetti di cursore si spengono sul touch. Smooth scroll e loader si attivano solo dove li monti.">
          <div className="flex flex-col gap-12">
            <EffectsScroll />
            <EffectsScrollMore />
          </div>
        </Section>
        <Section id="filtri" eyebrow="06 · Filtri" title="Dithering, ASCII, pixel, vetro scanalato, gooey e motion blur" description="Filtri SVG e shader che si fermano fuori dallo schermo.">
          <EffectsFilters />
        </Section>
        <Section id="micro" eyebrow="07 · Micro-interazioni" title="Piccoli gesti che fanno la differenza" description="Numeri che scorrono, pulsanti con stati, conferme a scorrimento, isole che cambiano forma e popover che nascono dal pulsante. Tutti usabili da tastiera.">
          <EffectsMicro />
        </Section>
        <Section id="pulsanti" eyebrow="08 · Pulsanti e sfocature" title="Pulsanti speciali e sfocatura progressiva" description="Cinque pulsanti per le call to action più importanti e una sfocatura che sale piano verso il bordo.">
          <EffectsButtons />
        </Section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">Fenix UI v0.1 · effetti</div>
      </footer>
      <Toaster position="bottom-right" />
    </>
  );
}
