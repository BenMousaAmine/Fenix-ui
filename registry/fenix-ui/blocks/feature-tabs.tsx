"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { BarChart3, Check, FileText, Table2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProductMock } from "@/registry/fenix-ui/blocks/product-mock";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";

type FeatureTab = {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  text: string;
  points: ReadonlyArray<string>;
  media: ReactNode;
};

type FeatureTabsProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  tabs?: ReadonlyArray<FeatureTab>;
  className?: string;
};

const defaultTabs: ReadonlyArray<FeatureTab> = [
  {
    id: "analisi",
    label: "Analisi",
    icon: BarChart3,
    title: "Capisci cosa funziona in un colpo d'occhio",
    text: "Metti a confronto periodi, canali e prodotti senza esportare nulla.",
    points: ["Confronto con il periodo precedente", "Filtri salvati per il team", "Esportazione in PDF e CSV"],
    media: <ProductMock variant="dashboard" />,
  },
  {
    id: "dati",
    label: "Database",
    icon: Table2,
    title: "Tabelle che sembrano fogli, ma con superpoteri",
    text: "Viste filtrate, campi collegati e modifiche in blocco su migliaia di righe.",
    points: ["Viste personali e condivise", "Campi formula e relazioni", "Cronologia di ogni modifica"],
    media: <ProductMock variant="table" />,
  },
  {
    id: "documenti",
    label: "Documenti",
    icon: FileText,
    title: "Scrivi insieme, decidi più in fretta",
    text: "Documenti collegati ai dati, con commenti e approvazioni nello stesso posto.",
    points: ["Modifica in tempo reale", "Commenti e menzioni", "Modelli per ogni processo"],
    media: <ProductMock variant="editor" />,
  },
];

function FeatureTabs({
  eyebrow = "Come funziona",
  title = "Tre strumenti, un'unica fonte di verità",
  description = "Passa da una vista all'altra senza perdere il filo: i dati sono sempre gli stessi.",
  tabs = defaultTabs,
  className,
}: FeatureTabsProps) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");
  const current = tabs.find((tab) => tab.id === active) ?? tabs[0];

  return (
    <section data-slot="feature-tabs" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div role="tablist" aria-label="Funzioni" className="mx-auto mt-12 flex w-fit max-w-full gap-1 overflow-x-auto rounded-2xl border border-border bg-muted/60 p-1 [scrollbar-width:none]">
          {tabs.map((tab) => {
            const selected = tab.id === current?.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActive(tab.id)}
                className="relative flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-body-sm font-medium text-muted-foreground outline-none transition-colors aria-selected:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {selected && <motion.span layoutId="feature-tab-pill" transition={spring.snappy} className="absolute inset-0 rounded-xl bg-card shadow-sm" />}
                <tab.icon className="relative size-4" />
                <span className="relative">{tab.label}</span>
              </button>
            );
          })}
        </div>
        {current && (
          <div id={`panel-${current.id}`} role="tabpanel" aria-labelledby={`tab-${current.id}`} className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_1.6fr]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={current.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring.snappy} className="flex flex-col gap-4">
                <h3 className="text-title-lg text-balance">{current.title}</h3>
                <p className="text-body text-muted-foreground">{current.text}</p>
                <ul className="mt-2 flex flex-col gap-2.5">
                  {current.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-body-sm">
                      <Check className="size-4 text-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={current.id} initial={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 1.01, filter: "blur(6px)" }} transition={spring.smooth} className="rounded-[1.25rem] border border-border bg-muted/40 p-2">
                {current.media}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </BlockContainer>
    </section>
  );
}

export { FeatureTabs };
