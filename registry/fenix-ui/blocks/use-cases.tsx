"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { Briefcase, Building2, ShoppingBag, Store } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";

type UseCase = { title: string; text: string; metric: string };

type Sector = { id: string; label: string; icon: LucideIcon; headline: string; cases: ReadonlyArray<UseCase> };

type UseCasesProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  sectors?: ReadonlyArray<Sector>;
  className?: string;
};

const defaultSectors: ReadonlyArray<Sector> = [
  {
    id: "ecommerce",
    label: "E-commerce",
    icon: ShoppingBag,
    headline: "Vendi su più canali senza perdere il conto",
    cases: [
      { title: "Scorte sincronizzate", text: "Shopify, Amazon e negozio fisico leggono lo stesso magazzino.", metric: "0 ordini annullati" },
      { title: "Clienti fedeli", text: "Segmenti automatici per chi non compra da 60 giorni.", metric: "+22% riacquisti" },
      { title: "Resi veloci", text: "Etichetta e rimborso partono dalla stessa schermata.", metric: "−40% tempo per reso" },
    ],
  },
  {
    id: "agenzie",
    label: "Agenzie",
    icon: Briefcase,
    headline: "Ogni cliente, ogni ora, ogni margine",
    cases: [
      { title: "Timesheet automatici", text: "Le ore si registrano dal calendario e dalle attività.", metric: "−3 h a settimana" },
      { title: "Margini per progetto", text: "Vedi subito quali clienti rendono davvero.", metric: "+15% margine" },
      { title: "Report per il cliente", text: "Un link sempre aggiornato invece del PDF del venerdì.", metric: "1 clic" },
    ],
  },
  {
    id: "retail",
    label: "Negozi",
    icon: Store,
    headline: "La cassa e il gestionale finalmente insieme",
    cases: [
      { title: "Vendite per turno", text: "Scopri quali orari e quali commessi vendono di più.", metric: "+9% scontrino medio" },
      { title: "Riordini automatici", text: "Gli ordini ai fornitori partono sotto soglia.", metric: "0 scaffali vuoti" },
      { title: "Fidelity", text: "Punti e promozioni senza tessere di plastica.", metric: "+31% iscritti" },
    ],
  },
  {
    id: "aziende",
    label: "PMI",
    icon: Building2,
    headline: "Un gestionale che cresce con te",
    cases: [
      { title: "Approvazioni", text: "Spese e acquisti approvati dal telefono.", metric: "2 min per richiesta" },
      { title: "Fatture", text: "Emissione, invio allo SDI e solleciti automatici.", metric: "−18 giorni d'incasso" },
      { title: "Cruscotto della direzione", text: "I numeri che contano su una pagina sola.", metric: "1 schermata" },
    ],
  },
];

function UseCases({
  eyebrow = "Per il tuo settore",
  title = "Lo stesso strumento, adattato a come lavori",
  description = "Scegli il tuo settore e guarda cosa fanno ogni giorno aziende simili alla tua.",
  sectors = defaultSectors,
  className,
}: UseCasesProps) {
  const [active, setActive] = useState(sectors[0]?.id ?? "");
  const current = sectors.find((sector) => sector.id === active) ?? sectors[0];

  return (
    <section data-slot="use-cases" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div role="tablist" aria-label="Settori" className="mt-12 flex flex-wrap justify-center gap-2">
          {sectors.map((sector) => (
            <button
              key={sector.id}
              type="button"
              role="tab"
              aria-selected={sector.id === current?.id}
              onClick={() => setActive(sector.id)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-body-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground aria-selected:border-foreground aria-selected:bg-foreground aria-selected:text-background focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <sector.icon className="size-4" />
              {sector.label}
            </button>
          ))}
        </div>
        {current && (
          <div role="tabpanel" aria-label={current.label} className="mt-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={current.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={spring.smooth} className="flex flex-col gap-6">
                <h3 className="text-center text-title-lg text-balance">{current.headline}</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {current.cases.map((item) => (
                    <div key={item.title} className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-6">
                      <span className="w-fit rounded-full bg-success-soft px-2.5 py-1 text-caption font-medium text-success-text">{item.metric}</span>
                      <h4 className="text-title-sm">{item.title}</h4>
                      <p className="text-body-sm text-muted-foreground">{item.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </BlockContainer>
    </section>
  );
}

export { UseCases };
