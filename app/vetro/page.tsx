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
  title: "Vetro · Fenix UI",
};

const sections = [
  { id: "laboratorio", label: "Laboratorio" },
  { id: "lente", label: "Lente" },
  { id: "rivelazione", label: "Rivelazione" },
  { id: "componenti", label: "Componenti" },
  { id: "scrivania", label: "Scrivania" },
  { id: "mockup", label: "Mockup" },
  { id: "regole", label: "Regole" },
] as const;

export default function GlassPage() {
  return (
    <>
      <SiteHeader current="vetro" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · vetro</p>
          <h1 className="mt-4 max-w-[18ch] text-display text-balance">Vetro che piega la luce.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Rifrazione vera sul bordo, dispersione dei colori, riflessi e gocce che si fondono. Calcolato da noi, con ripieghi per ogni browser e per chi preferisce meno trasparenza.
          </p>
        </div>
        <Section id="laboratorio" eyebrow="01 · Laboratorio" title="Regola il tuo vetro" description="Trascina le gocce, avvicinale per farle fondere e cambia ogni parametro. Il codice per riusare le impostazioni è sotto i cursori.">
          <GlassLab />
        </Section>
        <Section id="lente" eyebrow="02 · Lente" title="Una lente da trascinare" description="Si sposta con il mouse, con il dito o con le frecce quando ha il focus.">
          <GlassLenses />
        </Section>
        <Section id="rivelazione" eyebrow="03 · Rivelazione" title="Una goccia che diventa logo" description="La goccia si gonfia, diventa una tessera e scopre il marchio. Con il movimento ridotto compare già al suo posto.">
          <GlassRevealDemo />
        </Section>
        <Section id="componenti" eyebrow="04 · Componenti" title="I componenti in vetro" description="Le versioni in vetro si attivano con una prop. Con la trasparenza ridotta diventano solide da sole.">
          <GlassComponents />
        </Section>
        <Section id="scrivania" eyebrow="05 · Scrivania" title="Una scrivania tutta in vetro" description="Barra dei menu, lettore, centro di controllo, una finestra e il dock: ogni pezzo è un blocco installabile. Passa sul dock per ingrandire le icone, oppure usa le frecce.">
          <GlassDesktop />
        </Section>
        <Section id="mockup" eyebrow="06 · Mockup" title="Laptop e telefono" description="Dentro c'è React vero, non uno screenshot: qui un nostro modello e una schermata di blocco in vetro. Seguono il puntatore con una leggera inclinazione.">
          <GlassMockups />
        </Section>
        <Section id="regole" eyebrow="07 · Regole" title="Quando e come usare il vetro" description="Il vetro è bello solo se si legge. Queste regole valgono per tutto il sistema.">
          <GlassRules />
        </Section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">Fenix UI · vetro</div>
      </footer>
      <Toaster position="bottom-right" />
    </>
  );
}
