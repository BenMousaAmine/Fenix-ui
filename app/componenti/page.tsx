import type { Metadata } from "next";
import { Section } from "@/components/showcase/section";
import { SiteHeader } from "@/components/showcase/site-header";
import { UiActions } from "@/components/showcase/ui-actions";
import { UiData } from "@/components/showcase/ui-data";
import { UiFeedback } from "@/components/showcase/ui-feedback";
import { UiForms } from "@/components/showcase/ui-forms";
import { UiOverlays } from "@/components/showcase/ui-overlays";
import { UiBigTable, UiContent, UiNavigation, UiSelection } from "@/components/showcase/ui-wave2";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Componenti · Fenix UI",
};

const sections = [
  { id: "azioni", label: "Azioni" },
  { id: "form", label: "Form" },
  { id: "overlay", label: "Overlay" },
  { id: "feedback", label: "Feedback" },
  { id: "dati", label: "Dati" },
  { id: "selezione", label: "Selezione e date" },
  { id: "navigazione", label: "Navigazione" },
  { id: "contenuti", label: "Contenuti" },
  { id: "tabella", label: "Tabella" },
] as const;

export default function ComponentsPage() {
  return (
    <>
      <SiteHeader current="componenti" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · ondate 1 e 2 · 52 componenti</p>
          <h1 className="mt-4 max-w-[18ch] text-display text-balance">I componenti base.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Costruiti su Base UI, con i materiali e le molle di Fenix. Ognuno si installa con{" "}
            <code className="font-mono text-body">npx shadcn add @fenix-ui/nome</code>.
          </p>
        </div>
        <Section id="azioni" eyebrow="01 · Azioni" title="Bottoni, toggle e segmented control" description="Pressione a scala 0,97 con la molla micro. Il bottone in vetro usa il materiale liquid.">
          <UiActions />
        </Section>
        <Section id="form" eyebrow="02 · Form" title="Campi e controlli" description="Etichette, aiuti ed errori collegati in automatico. La spunta e il pallino entrano con la molla micro.">
          <UiForms />
        </Section>
        <Section id="overlay" eyebrow="03 · Overlay" title="Dialog, drawer, popover e menu" description="Popover e menu nascono dal bottone che li apre. Le uscite durano l'80% delle entrate.">
          <UiOverlays />
        </Section>
        <Section id="feedback" eyebrow="04 · Feedback" title="Toast, progress, skeleton e spinner" description="Toast in vetro smerigliato con swipe per chiudere, avanzamento con la molla smooth.">
          <UiFeedback />
        </Section>
        <Section id="dati" eyebrow="05 · Dati" title="Badge, avatar, card, tabs e accordion" description="Gli indicatori delle tab scorrono, gli accordion animano l'altezza vera del contenuto.">
          <UiData />
        </Section>
        <Section id="selezione" eyebrow="06 · Selezione e date" title="Combobox, calendario, date, numeri e codici" description="Calendario in italiano, intervalli su due mesi, combobox con ricerca e chip, campo OTP con incolla automatico.">
          <UiSelection />
        </Section>
        <Section id="navigazione" eyebrow="07 · Navigazione" title="Navbar, mega menu, breadcrumb e barre di comandi" description="La navbar diventa vetro quando scorri e si nasconde scendendo. Il mega menu si sposta e cambia misura tra le voci.">
          <UiNavigation />
        </Section>
        <Section id="contenuti" eyebrow="08 · Contenuti" title="Menu contestuale, anteprime, scroll, sezioni e stati vuoti" description="Pezzi piccoli che ritornano in ogni schermata.">
          <UiContent />
        </Section>
        <Section id="tabella" eyebrow="09 · Tabella" title="Data table con 10.000 righe" description="Ricerca, filtri a faccette, ordinamento, colonne nascoste, selezione con azioni di massa. La versione paginata è nella dashboard.">
          <UiBigTable />
        </Section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">Fenix UI v0.1 · componenti base</div>
      </footer>
      <Toaster position="bottom-right" />
    </>
  );
}
