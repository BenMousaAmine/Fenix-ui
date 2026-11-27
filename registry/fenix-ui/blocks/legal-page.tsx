"use client";

import type { ReactNode } from "react";
import { Printer } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Button } from "@/registry/fenix-ui/ui/button";

type LegalSection = { id: string; title: string; body: ReactNode };

type LegalPageProps = {
  title?: string;
  updated?: { label: string; value: string };
  summary?: ReadonlyArray<string>;
  sections?: ReadonlyArray<LegalSection>;
  className?: string;
};

const defaultSections: ReadonlyArray<LegalSection> = [
  { id: "titolare", title: "Chi è il titolare del trattamento", body: <p>Il titolare è Fenix Srl, con sede in Via dell'Esempio 12, Milano. Puoi scriverci a privacy@fenix.example per qualsiasi domanda.</p> },
  {
    id: "dati",
    title: "Quali dati raccogliamo",
    body: (
      <>
        <p>Raccogliamo solo i dati necessari a offrirti il servizio:</p>
        <ul>
          <li>dati dell'account, come nome, email e azienda;</li>
          <li>dati che carichi nel servizio, come clienti e ordini;</li>
          <li>dati tecnici, come indirizzo IP e tipo di dispositivo.</li>
        </ul>
      </>
    ),
  },
  { id: "finalita", title: "Perché li usiamo", body: <p>Usiamo i dati per fornire il servizio, assisterti, migliorare il prodotto e adempiere agli obblighi di legge. Non vendiamo i tuoi dati a terzi.</p> },
  { id: "conservazione", title: "Per quanto tempo li conserviamo", body: <p>Conserviamo i dati per tutta la durata del contratto e per i 30 giorni successivi, salvo obblighi di legge che richiedano tempi più lunghi.</p> },
  { id: "diritti", title: "I tuoi diritti", body: <p>Puoi chiedere in qualsiasi momento di accedere ai tuoi dati, correggerli, cancellarli o riceverne una copia. Hai anche il diritto di presentare reclamo al Garante per la protezione dei dati personali.</p> },
];

function LegalPage({
  title = "Informativa sulla privacy",
  updated = { label: "1 novembre 2026", value: "2026-11-01" },
  summary = ["Raccogliamo solo i dati che servono al servizio.", "I dati restano su server in Europa.", "Non vendiamo i tuoi dati a nessuno.", "Puoi cancellare tutto quando vuoi."],
  sections = defaultSections,
  className,
}: LegalPageProps) {
  return (
    <div data-slot="legal-page" className={cn("pb-24 pt-16", className)}>
      <BlockContainer className="max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-8">
          <div>
            <h1 className="text-display tracking-tight">{title}</h1>
            <p className="mt-3 text-body-sm text-muted-foreground">
              Ultimo aggiornamento: <time dateTime={updated.value}>{updated.label}</time>
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => window.print()} className="print:hidden">
            <Printer />
            Stampa
          </Button>
        </div>
        <div className="mt-10 grid gap-12 lg:grid-cols-[14rem_1fr]">
          <nav aria-label="Indice" className="print:hidden">
            <ol className="sticky top-24 flex flex-col gap-2 text-body-sm">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="flex gap-2 text-muted-foreground transition-colors hover:text-foreground">
                    <span className="font-mono text-caption tabular-nums text-primary">{String(index + 1).padStart(2, "0")}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="flex max-w-prose flex-col gap-10">
            <aside className="rounded-3xl border border-border bg-muted/50 p-6">
              <h2 className="text-body font-medium">In breve</h2>
              <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-body-sm text-muted-foreground marker:text-primary">
                {summary.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} className="flex scroll-mt-24 flex-col gap-4 text-body text-muted-foreground [&_li]:pl-1 [&_ul]:list-disc [&_ul]:pl-6">
                <h2 className="flex gap-3 text-title text-foreground">
                  <span className="font-mono text-body tabular-nums text-primary">{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                {section.body}
              </section>
            ))}
          </div>
        </div>
      </BlockContainer>
    </div>
  );
}

export { LegalPage };
