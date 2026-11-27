"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";

type RoadmapItem = { id: string; title: string; text: string; votes: number; tag: string };

type RoadmapColumn = { id: string; title: string; period: string; tone: "success" | "soft" | "secondary"; items: ReadonlyArray<RoadmapItem> };

type RoadmapProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  columns?: ReadonlyArray<RoadmapColumn>;
  className?: string;
};

const defaultColumns: ReadonlyArray<RoadmapColumn> = [
  {
    id: "done",
    title: "Rilasciato",
    period: "Ottobre",
    tone: "success",
    items: [
      { id: "r1", title: "Modalità offline", text: "L'app mobile funziona anche senza rete.", votes: 412, tag: "Mobile" },
      { id: "r2", title: "Report programmati", text: "Ricevi i report via email ogni lunedì.", votes: 298, tag: "Report" },
    ],
  },
  {
    id: "doing",
    title: "In lavorazione",
    period: "Novembre",
    tone: "soft",
    items: [
      { id: "r3", title: "Assistente AI", text: "Domande in linguaggio naturale sui tuoi dati.", votes: 871, tag: "AI" },
      { id: "r4", title: "Fatturazione elettronica", text: "Invio diretto allo SDI dall'ordine.", votes: 534, tag: "Finanza" },
    ],
  },
  {
    id: "next",
    title: "In arrivo",
    period: "Primo trimestre",
    tone: "secondary",
    items: [
      { id: "r5", title: "Portale clienti", text: "I tuoi clienti vedono ordini e fatture.", votes: 356, tag: "Clienti" },
      { id: "r6", title: "Magazzini multipli", text: "Scorte separate per sede.", votes: 211, tag: "Magazzino" },
    ],
  },
];

function VoteButton({ votes }: { votes: number }) {
  const [voted, setVoted] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={voted}
      aria-label={voted ? "Rimuovi il voto" : "Vota questa funzione"}
      onClick={() => setVoted((value) => !value)}
      className="flex w-12 shrink-0 flex-col items-center rounded-xl border border-border py-1.5 text-caption font-medium text-muted-foreground outline-none transition-colors hover:bg-accent aria-pressed:border-primary aria-pressed:bg-fenix-blue-3 aria-pressed:text-fenix-blue-11 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <motion.span animate={voted ? { y: [0, -4, 0] } : { y: 0 }} transition={spring.snappy}>
        <ChevronUp className="size-4" />
      </motion.span>
      <span className="tabular-nums">{votes + (voted ? 1 : 0)}</span>
    </button>
  );
}

function Roadmap({
  eyebrow = "Roadmap pubblica",
  title = "Cosa stiamo costruendo",
  description = "Vota le funzioni che ti servono: decidiamo le priorità anche in base ai voti.",
  columns = defaultColumns,
  className,
}: RoadmapProps) {
  return (
    <section data-slot="roadmap" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {columns.map((column) => (
            <div key={column.id} className="flex flex-col gap-3 rounded-3xl border border-border bg-muted/40 p-4">
              <div className="flex items-center justify-between px-2 pb-1">
                <h3 className="text-title-sm">{column.title}</h3>
                <Badge variant={column.tone} size="sm">
                  {column.period}
                </Badge>
              </div>
              <ul className="flex flex-col gap-3">
                {column.items.map((item) => (
                  <li key={item.id} className="flex gap-3 rounded-2xl border border-border bg-card p-4 shadow-xs">
                    <VoteButton votes={item.votes} />
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="text-body-sm font-medium">{item.title}</span>
                      <span className="text-footnote text-muted-foreground">{item.text}</span>
                      <Badge variant="outline" size="sm" className="mt-1">
                        {item.tag}
                      </Badge>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </BlockContainer>
    </section>
  );
}

export { Roadmap };
