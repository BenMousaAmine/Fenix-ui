"use client";

import { startTransition, useRef, useState, type ReactNode } from "react";
import { PartyPopper } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Card } from "@/registry/fenix-ui/ui/card";
import { Label } from "@/registry/fenix-ui/ui/label";
import { Switch } from "@/registry/fenix-ui/ui/switch";
import { ConfettiTrigger } from "@/registry/fenix-ui/effects/confetti";
import { CursorReveal } from "@/registry/fenix-ui/effects/cursor-reveal";
import { CursorTrail } from "@/registry/fenix-ui/effects/cursor-trail";
import { CustomCursor } from "@/registry/fenix-ui/effects/custom-cursor";
import { HorizontalScroll } from "@/registry/fenix-ui/effects/horizontal-scroll";
import { IntroLoader } from "@/registry/fenix-ui/effects/intro-loader";
import { Magnetic } from "@/registry/fenix-ui/effects/magnetic";
import { MaskReveal } from "@/registry/fenix-ui/effects/mask-reveal";
import { PageTransition } from "@/registry/fenix-ui/effects/page-transition";
import { ParallaxImage } from "@/registry/fenix-ui/effects/parallax";
import { ScrollExpand } from "@/registry/fenix-ui/effects/scroll-expand";
import { ScrollLine } from "@/registry/fenix-ui/effects/scroll-line";
import { ScrollStory } from "@/registry/fenix-ui/effects/scroll-story";
import { ScrollTilt } from "@/registry/fenix-ui/effects/scroll-tilt";
import { SmoothScroll } from "@/registry/fenix-ui/effects/smooth-scroll";
import { VelocitySkew } from "@/registry/fenix-ui/effects/velocity-skew";

function Caption({ children }: { children: ReactNode }) {
  return <span className="font-mono text-caption text-muted-foreground">{children}</span>;
}

function gradient(hue: number): string {
  return `linear-gradient(135deg, oklch(0.7 0.18 ${hue}), oklch(0.45 0.2 ${hue + 40}))`;
}

const steps = [
  { id: "s1", title: "Raccogli", text: "Tutti i dati dei clienti in un posto solo, aggiornati in tempo reale.", hue: 262 },
  { id: "s2", title: "Capisci", text: "Grafici e segmenti che rispondono alle domande prima che tu le faccia.", hue: 200 },
  { id: "s3", title: "Agisci", text: "Automazioni che partono da sole quando un cliente cambia comportamento.", hue: 320 },
];

const pages = {
  a: { title: "Panoramica", text: "Ricavi in crescita del 9% rispetto al mese scorso.", hue: 262 },
  b: { title: "Clienti", text: "1.133 clienti attivi, 62 nuovi questa settimana.", hue: 160 },
} as const;

export function EffectsScroll() {
  const cursorArea = useRef<HTMLDivElement>(null);
  const [smooth, setSmooth] = useState(false);
  const [page, setPage] = useState<keyof typeof pages>("a");
  const [loader, setLoader] = useState(0);

  return (
    <div className="flex flex-col gap-14">
      {smooth && <SmoothScroll />}
      {loader > 0 && <IntroLoader key={loader} once={false} />}

      <div className="flex flex-wrap items-center gap-6 rounded-3xl border border-border bg-card p-6">
        <Label>
          <Switch checked={smooth} onCheckedChange={setSmooth} />
          Smooth scroll su tutta la pagina
        </Label>
        <Button variant="outline" onClick={() => setLoader((value) => value + 1)}>
          Mostra il loader iniziale
        </Button>
        <ConfettiTrigger
          render={
            <Button>
              <PartyPopper />
              Festeggia
            </Button>
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <Caption>custom-cursor e magnetic · muovi il mouse nel riquadro</Caption>
          <div ref={cursorArea} className="relative flex h-64 items-center justify-center gap-6 rounded-3xl border border-border bg-card">
            <CustomCursor scope={cursorArea} />
            <Magnetic>
              <Button size="lg">Magnetico</Button>
            </Magnetic>
            <Magnetic strength={0.5}>
              <span data-cursor="Apri" className="flex size-20 items-center justify-center rounded-full bg-fenix-blue-3 text-center text-footnote font-medium text-fenix-blue-11">
                Con etichetta
              </span>
            </Magnetic>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Caption>cursor-trail · scia e scintille</Caption>
          <div className="grid h-64 grid-cols-2 gap-3">
            <CursorTrail className="flex items-center justify-center rounded-3xl border border-border bg-card text-body-sm text-muted-foreground">Nastro</CursorTrail>
            <CursorTrail variant="sparks" className="flex items-center justify-center rounded-3xl border border-border bg-card text-body-sm text-muted-foreground">
              Scintille
            </CursorTrail>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Caption>cursor-reveal · il cerchio scopre l&apos;altra versione</Caption>
        <CursorReveal
          className="h-64 rounded-3xl border border-border"
          base={
            <div className="flex size-full items-center justify-center bg-card">
              <span className="text-display-sm text-muted-foreground">Prima</span>
            </div>
          }
          revealed={
            <div className="flex size-full items-center justify-center" style={{ background: gradient(262) }}>
              <span className="text-display-sm text-white">Dopo</span>
            </div>
          }
        />
      </div>

      <div className="flex flex-col gap-3">
        <Caption>page-transition · cambio di vista con la View Transition di React</Caption>
        <div className="flex gap-2">
          {(Object.keys(pages) as Array<keyof typeof pages>).map((key) => (
            <Button key={key} variant={page === key ? "primary" : "outline"} size="sm" onClick={() => startTransition(() => setPage(key))}>
              {pages[key].title}
            </Button>
          ))}
        </div>
        <PageTransition variant="slide">
          <Card key={page} className="h-40 justify-end gap-1 px-6 py-5" style={{ background: gradient(pages[page].hue) }}>
            <span className="text-title text-white">{pages[page].title}</span>
            <span className="text-body-sm text-white/80">{pages[page].text}</span>
          </Card>
        </PageTransition>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <Caption>parallax · l&apos;immagine scorre dentro la cornice</Caption>
          <ParallaxImage src="/showcase/landscape.svg" alt="Paesaggio al tramonto" className="h-72 rounded-3xl" />
        </div>
        <div className="flex flex-col gap-3">
          <Caption>scroll-tilt · il prodotto si raddrizza</Caption>
          <ScrollTilt>
            <div className="flex h-72 flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
              <div className="flex h-8 items-center gap-1.5 border-b border-border px-3">
                <span className="size-2.5 rounded-full bg-fenix-red-9" />
                <span className="size-2.5 rounded-full bg-fenix-amber-9" />
                <span className="size-2.5 rounded-full bg-fenix-green-9" />
              </div>
              <div className="flex-1" style={{ background: gradient(220) }} />
            </div>
          </ScrollTilt>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Caption>scroll-expand · parte piccolo, arriva a tutta larghezza</Caption>
        <ScrollExpand>
          <div className="flex h-96 items-center justify-center" style={{ background: gradient(300) }}>
            <span className="text-display text-white">Benvenuto</span>
          </div>
        </ScrollExpand>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <Caption>mask-reveal · cerchio</Caption>
          <MaskReveal className="h-80 overflow-hidden rounded-3xl">
            <img src="/showcase/landscape.svg" alt="Paesaggio" className="size-full object-cover" />
          </MaskReveal>
        </div>
        <div className="flex flex-col gap-3">
          <Caption>mask-reveal · riquadro</Caption>
          <MaskReveal shape="inset" className="h-80 overflow-hidden rounded-3xl">
            <div className="size-full" style={{ background: gradient(160) }} />
          </MaskReveal>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-3">
          <Caption>scroll-line · si disegna mentre scorri</Caption>
          <ScrollLine className="h-[32rem]" />
        </div>
        <div className="flex flex-col gap-3">
          <Caption>velocity-skew · scorri veloce</Caption>
          <VelocitySkew className="flex flex-col gap-4">
            {[1, 2, 3].map((index) => (
              <div key={index} className="flex h-40 items-end rounded-3xl p-6 text-title text-white" style={{ background: gradient(200 + index * 40) }}>
                Blocco {index}
              </div>
            ))}
          </VelocitySkew>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Caption>scroll-story · il testo scorre, l&apos;immagine resta</Caption>
        <ScrollStory
          steps={steps.map((step) => ({
            id: step.id,
            title: step.title,
            text: step.text,
            media: (
              <div className="flex size-full items-center justify-center text-display text-white" style={{ background: gradient(step.hue) }}>
                {step.title}
              </div>
            ),
          }))}
        />
      </div>

      <div className="flex flex-col gap-3">
        <Caption>horizontal-scroll · la sezione scorre di lato</Caption>
        <HorizontalScroll trackClassName="px-[var(--fenix-gutter)]">
          {[262, 200, 160, 80, 30, 320].map((hue, index) => (
            <div key={hue} className="flex h-[60vh] w-[70vw] max-w-xl shrink-0 items-end rounded-3xl p-8 text-display-sm text-white" style={{ background: gradient(hue) }}>
              Capitolo {index + 1}
            </div>
          ))}
        </HorizontalScroll>
      </div>
    </div>
  );
}
