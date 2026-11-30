import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlocksClosing } from "@/components/showcase/blocks-closing";
import { BlocksInteractive } from "@/components/showcase/blocks-extra";
import { BlocksOpening } from "@/components/showcase/blocks-opening";
import { BlocksStory } from "@/components/showcase/blocks-story";
import { SiteHeader } from "@/components/showcase/site-header";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Blocchi · Fenix UI",
};

const sections = [
  { id: "apertura", label: "Apertura" },
  { id: "racconto", label: "Racconto" },
  { id: "chiusura", label: "Prova e chiusura" },
  { id: "interattivi", label: "Interattivi" },
  { id: "pagine", label: "Pagine" },
] as const;

const pages = [
  { href: "/pagine/articolo", name: "article-page", title: "Articolo", text: "Indice che segue la lettura, barra di avanzamento, articoli correlati." },
  { href: "/pagine/assistenza", name: "help-center", title: "Centro assistenza", text: "Ricerca istantanea con la scorciatoia /, categorie e articoli più letti." },
  { href: "/pagine/integrazioni", name: "integrations-directory", title: "Directory integrazioni", text: "Ricerca, filtri per categoria e scheda della singola integrazione." },
  { href: "/pagine/privacy", name: "legal-page", title: "Pagina legale", text: "Riassunto in breve, indice numerato e versione da stampare." },
  { href: "/pagine/coming-soon", name: "coming-soon", title: "Coming soon", text: "Conto alla rovescia su shader e iscrizione alla lista." },
];

function GroupTitle({ id, eyebrow, title, description }: { id: string; eyebrow: string; title: string; description: string }) {
  return (
    <div id={id} className="scroll-mt-16 border-t border-border bg-muted/30">
      <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-14">
        <p className="font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>
        <h2 className="mt-2 text-title-lg">{title}</h2>
        <p className="mt-2 max-w-prose text-body text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

export default function BlocksPage() {
  return (
    <>
      <SiteHeader current="blocchi" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-14 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · ondata 4a · 57 blocchi landing</p>
          <h1 className="mt-4 max-w-[20ch] text-display text-balance">Sezioni pronte per qualsiasi sito.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Ogni blocco prende i contenuti da props tipizzate e parte con testi di esempio. Copia il comando sopra il blocco per installarlo con tutte le sue dipendenze.
          </p>
        </div>
        <GroupTitle id="apertura" eyebrow="01 · Apertura" title="Annunci, navbar, hero e prove sociali" description="La prima schermata: sei hero diversi, dalla versione centrata a quella con shader e prodotto in 3D." />
        <BlocksOpening />
        <GroupTitle id="racconto" eyebrow="02 · Racconto" title="Funzioni, numeri, storia e contenuti" description="Le sezioni che spiegano il prodotto, l'azienda e chi la usa." />
        <BlocksStory />
        <GroupTitle id="chiusura" eyebrow="03 · Prova e chiusura" title="Testimonianze, prezzi, form e footer" description="Le sezioni che convincono e convertono, più cookie banner e popup." />
        <BlocksClosing />
        <GroupTitle id="interattivi" eyebrow="05 · Interattivi" title="Kanban, calendario, mappe, terminale e confronti" description="Blocchi che si usano: trascini le schede, sfogli il calendario, scorri il confronto e guardi le notifiche arrivare." />
        <BlocksInteractive />
        <GroupTitle id="pagine" eyebrow="06 · Pagine" title="Pagine complete" description="Cinque pagine intere, ognuna con navbar e footer dei blocchi qui sopra." />
        <div className="mx-auto grid max-w-content gap-4 px-[var(--fenix-gutter)] py-14 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => (
            <Link key={page.href} href={page.href} className="group/page flex flex-col gap-2 rounded-3xl border border-border bg-card p-6 transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex items-center justify-between">
                <span className="text-title-sm">{page.title}</span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover/page:-translate-y-0.5 group-hover/page:translate-x-0.5" />
              </span>
              <span className="text-body-sm text-muted-foreground">{page.text}</span>
              <code className="mt-2 font-mono text-caption text-muted-foreground">@fenix-ui/{page.name}</code>
            </Link>
          ))}
        </div>
      </main>
      <Toaster position="bottom-right" />
    </>
  );
}
