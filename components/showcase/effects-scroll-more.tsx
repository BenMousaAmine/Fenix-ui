"use client";

import { useRef } from "react";
import { HeroParallax } from "@/registry/fenix-ui/effects/hero-parallax";
import { LaptopScroll } from "@/registry/fenix-ui/effects/laptop-scroll";
import { ParallaxColumns } from "@/registry/fenix-ui/effects/parallax-columns";
import { ScrollProgress } from "@/registry/fenix-ui/effects/scroll-progress";

const art = (hue: number) => <div className="size-full" style={{ background: `linear-gradient(135deg, oklch(0.68 0.17 ${hue}), oklch(0.42 0.15 ${(hue + 70) % 360}))` }} />;

const cards = ["Orbita", "Pagina", "Lumen", "Nuvola", "Marea", "Onda", "Prisma", "Vetro", "Faro", "Atlante", "Cometa", "Brezza", "Delta", "Quarzo", "Rotta"].map((title, index) => ({ id: title, title, art: art((index * 47) % 360) }));

const columnItems = Array.from({ length: 12 }, (_, index) => (
  <div key={index} className="aspect-[3/4] rounded-2xl shadow-md" style={{ background: `linear-gradient(160deg, oklch(0.72 0.14 ${(index * 53) % 360}), oklch(0.5 0.15 ${(index * 53 + 40) % 360}))` }} />
));

function Article() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-caption text-muted-foreground">scroll-progress · dentro un contenitore</span>
      <div ref={box} className="relative h-72 overflow-y-auto rounded-3xl border border-border bg-card">
        <ScrollProgress container={box} fixed={false} />
        <article className="flex flex-col gap-4 p-6 text-body-sm text-muted-foreground">
          <h3 className="text-title-sm text-foreground">Come leggere un design system</h3>
          {Array.from({ length: 8 }, (_, index) => (
            <p key={index}>
              Ogni paragrafo spinge avanti la barra in alto. Funziona sulla pagina intera o, come qui, dentro un contenitore che scorre: basta passare il riferimento all&apos;elemento.
            </p>
          ))}
        </article>
      </div>
    </div>
  );
}

function LaptopContent() {
  return (
    <div className="flex size-full flex-col bg-[oklch(0.16_0.03_262)] p-16 text-white">
      <p className="font-mono text-caption uppercase tracking-widest text-white/60">Fenix UI</p>
      <p className="mt-6 max-w-2xl text-[5rem] font-semibold leading-none tracking-tight">Il laptop si apre mentre scorri.</p>
      <div className="mt-auto grid grid-cols-3 gap-6">
        {[262, 330, 190].map((hue) => (
          <div key={hue} className="h-40 rounded-3xl" style={{ background: `linear-gradient(135deg, oklch(0.62 0.2 ${hue}), oklch(0.42 0.16 ${hue + 40}))` }} />
        ))}
      </div>
    </div>
  );
}

export function EffectsScrollMore() {
  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-6 md:grid-cols-2 [&>*]:min-w-0">
        <Article />
        <div className="flex flex-col gap-2">
          <span className="font-mono text-caption text-muted-foreground">parallax-columns</span>
          <div className="h-72 overflow-hidden rounded-3xl border border-border p-4">
            <ParallaxColumns items={columnItems} distance={160} />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-mono text-caption text-muted-foreground">laptop-scroll · scorri</span>
        <div className="overflow-clip rounded-3xl border border-border">
          <LaptopScroll title={<p className="text-title-lg">Mostra il prodotto mentre scorri</p>}>
            <LaptopContent />
          </LaptopScroll>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-mono text-caption text-muted-foreground">hero-parallax · scorri</span>
        <div className="overflow-hidden rounded-3xl border border-border">
          <HeroParallax cards={cards}>
            <p className="font-mono text-caption uppercase tracking-widest text-primary">Clienti</p>
            <h3 className="mt-3 max-w-xl text-display-sm">Quindici prodotti costruiti con Fenix</h3>
          </HeroParallax>
        </div>
      </div>
    </div>
  );
}
