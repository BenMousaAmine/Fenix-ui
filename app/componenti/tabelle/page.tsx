import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/showcase/section";
import { SiteHeader } from "@/components/showcase/site-header";
import { TablesDetails } from "@/components/showcase/tables-details";
import { TablesResponsive } from "@/components/showcase/tables-responsive";
import { TablesServer } from "@/components/showcase/tables-server";
import { TablesPagination, TablesStyles } from "@/components/showcase/tables-styles";
import { TablesWide } from "@/components/showcase/tables-wide";
import { UiBigTable } from "@/components/showcase/ui-wave2";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Tabelle · Fenix UI",
};

const sections = [
  { id: "stili", label: "Stili" },
  { id: "paginazione", label: "Paginazione" },
  { id: "server", label: "Lato server" },
  { id: "larga", label: "Super larga" },
  { id: "responsive", label: "Responsive" },
  { id: "dettagli", label: "Dettagli e totali" },
  { id: "virtuale", label: "10.000 righe" },
] as const;

export default function TablesPage() {
  return (
    <>
      <SiteHeader current="componenti" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <Link href="/componenti" className="inline-flex items-center gap-1.5 text-footnote text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Componenti
          </Link>
          <p className="mt-6 font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · tabelle</p>
          <h1 className="mt-4 max-w-[18ch] text-display text-balance">Tabelle per ogni quantità di dati.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Dalla tabella semplice a quella con 28 colonne, fino alla card su mobile. Tutto con{" "}
            <code className="font-mono text-body">npx shadcn add @fenix-ui/data-table</code>.
          </p>
        </div>
        <Section id="stili" eyebrow="01 · Stili" title="Righe, alterne, griglia o senza bordi" description="Quattro stili e tre densità, sullo stesso componente Table. Il default resta quello di sempre.">
          <TablesStyles />
        </Section>
        <Section id="paginazione" eyebrow="02 · Paginazione" title="Quattro modi di sfogliare" description="Numeri con i puntini, semplice, compatta con salto alla pagina e carica altri. Si sceglie con una prop.">
          <TablesPagination />
        </Section>
        <Section id="server" eyebrow="03 · Lato server" title="Pagine, ricerca e ordinamento sul server" description="La tabella chiede solo la pagina che serve e mostra le righe scheletro mentre aspetta. Qui il server è simulato, con 1.284 ordini.">
          <TablesServer />
        </Section>
        <Section id="larga" eyebrow="04 · Super larga" title="28 colonne senza perdersi" description="Nome e azioni restano fissi mentre scorri, l'intestazione resta in alto, le colonne si allargano trascinando il bordo. Un'ombra indica che c'è altro.">
          <TablesWide />
        </Section>
        <Section id="responsive" eyebrow="05 · Responsive" title="Dal desktop alla card" description="Ogni colonna ha una priorità: quando lo spazio cala spariscono prima le meno importanti, poi ogni riga diventa una card. Conta la larghezza della tabella, non dello schermo.">
          <TablesResponsive />
        </Section>
        <Section id="dettagli" eyebrow="06 · Dettagli e totali" title="Righe espandibili e totali in fondo" description="Il dettaglio si apre sotto la riga senza cambiare pagina. I totali seguono i filtri.">
          <TablesDetails />
        </Section>
        <Section id="virtuale" eyebrow="07 · 10.000 righe" title="Virtualizzata" description="Il browser disegna solo le righe visibili. Ricerca, filtri e ordinamento lavorano su tutte.">
          <UiBigTable />
        </Section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">Fenix UI · tabelle</div>
      </footer>
      <Toaster position="bottom-right" />
    </>
  );
}
