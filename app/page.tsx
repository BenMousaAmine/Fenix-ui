import { Colors } from "@/components/showcase/colors";
import { Materials } from "@/components/showcase/materials";
import { Motion } from "@/components/showcase/motion";
import { Radius } from "@/components/showcase/radius";
import { Section } from "@/components/showcase/section";
import { Shadows } from "@/components/showcase/shadows";
import { SiteHeader } from "@/components/showcase/site-header";
import { Spacing } from "@/components/showcase/spacing";
import { Typography } from "@/components/showcase/typography";

const sections = [
  { id: "colori", label: "Colori" },
  { id: "tipografia", label: "Tipografia" },
  { id: "spazi", label: "Spazi" },
  { id: "raggi", label: "Raggi" },
  { id: "ombre", label: "Ombre" },
  { id: "materiali", label: "Materiali" },
  { id: "molle", label: "Molle" },
] as const;

export default function Page() {
  return (
    <>
      <SiteHeader current="fondamenta" sections={sections} />

      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-16 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · fondamenta · v0.1</p>
          <h1 className="mt-4 max-w-[16ch] text-display text-balance">Le fondamenta di Fenix UI.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Colori, tipografia, spazi, raggi, ombre, materiali e molle. Tutto quello che vedi arriva dai token in{" "}
            <code className="font-mono text-body">registry/fenix-ui/tokens</code> e si installa con il registry.
          </p>
        </div>

        <Section
          id="colori"
          eyebrow="01 · Colori"
          title="Il tuo colore, su tutto il sistema"
          description="Scegli colore, grigi, angoli e carattere: l'intera libreria si aggiorna dal vivo. Sotto trovi 14 scale da 12 gradini in OKLCH, separate per chiaro e scuro, e i ruoli semantici con i nomi di shadcn."
        >
          <Colors />
        </Section>
        <Section
          id="tipografia"
          eyebrow="02 · Tipografia"
          title="Geist e Geist Mono"
          description="Una scala con nomi semantici. I display crescono con lo schermo, i testi dell'interfaccia restano fissi."
        >
          <Typography />
        </Section>
        <Section
          id="spazi"
          eyebrow="03 · Spazi"
          title="Base di 4 px"
          description="La scala di Tailwind con base 4 px, più gutter e spazio tra sezioni fluidi."
        >
          <Spacing />
        </Section>
        <Section
          id="raggi"
          eyebrow="04 · Raggi"
          title="Una scala da un solo valore"
          description="Da xs a 4xl, tutti calcolati da --radius."
        >
          <Radius />
        </Section>
        <Section
          id="ombre"
          eyebrow="05 · Ombre"
          title="Ombre a strati"
          description="Cinque livelli, un alone per gli accenti e un'ombra interna per i campi."
        >
          <Shadows />
        </Section>
        <Section
          id="materiali"
          eyebrow="06 · Materiali"
          title="Dal solido al liquid glass"
          description="Sette materiali in quattro famiglie. Ogni livello ha un ripiego per i browser che non lo supportano e per chi riduce la trasparenza."
        >
          <Materials />
        </Section>
        <Section
          id="molle"
          eyebrow="07 · Molle"
          title="Un solo modo di muoversi"
          description="Otto token di movimento. Le molle senza rimbalzo condividono la stessa curva: cambia solo la durata."
        >
          <Motion />
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">
          Fenix UI v0.1 · fondamenta
        </div>
      </footer>
    </>
  );
}
