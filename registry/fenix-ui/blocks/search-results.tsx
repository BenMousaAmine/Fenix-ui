"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { FileText, MessagesSquare, Search, SearchX, ShoppingBag, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/registry/fenix-ui/ui/empty";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type ResultKind = "cliente" | "documento" | "ordine" | "messaggio";

type SearchResult = { id: string; kind: ResultKind; title: string; snippet: string; meta: string; date: string };

const kindMeta: Record<ResultKind, { label: string; icon: LucideIcon }> = {
  cliente: { label: "Clienti", icon: Users },
  documento: { label: "Documenti", icon: FileText },
  ordine: { label: "Ordini", icon: ShoppingBag },
  messaggio: { label: "Messaggi", icon: MessagesSquare },
};

const corpus: ReadonlyArray<SearchResult> = [
  { id: "r1", kind: "cliente", title: "Lumen Srl", snippet: "Cliente Business dal 2025, rinnovo del contratto previsto a gennaio.", meta: "24 posti · Milano", date: "2026-11-20" },
  { id: "r2", kind: "documento", title: "Contratto di rinnovo Lumen", snippet: "Il rinnovo del contratto include il modulo magazzino e il supporto prioritario.", meta: "PDF · 4 pagine", date: "2026-11-18" },
  { id: "r3", kind: "ordine", title: "Ordine #2841", snippet: "Rinnovo annuale piano Business, pagato con carta.", meta: "€ 11.232", date: "2026-11-01" },
  { id: "r4", kind: "messaggio", title: "Marco Bellini in #vendite", snippet: "Ho sentito Laura per il rinnovo: vogliono partire a gennaio.", meta: "Chat del team", date: "2026-11-19" },
  { id: "r5", kind: "documento", title: "Guida al rinnovo dei piani", snippet: "Come gestire rinnovo, upgrade e downgrade dei piani dei clienti.", meta: "Documento interno", date: "2026-09-02" },
  { id: "r6", kind: "cliente", title: "Orbitly", snippet: "Cliente Pro, in attesa del rinnovo dopo il periodo di prova.", meta: "8 posti · Lisbona", date: "2026-10-28" },
  { id: "r7", kind: "ordine", title: "Ordine #2799", snippet: "Fattura in attesa di pagamento, sollecito inviato.", meta: "€ 858", date: "2026-10-12" },
];

function Highlight({ text, query }: { text: string; query: string }): ReactNode {
  const terms = query.trim().split(/\s+/).filter((term) => term.length > 1);
  if (!terms.length) return text;
  const pattern = new RegExp(`(${terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return text.split(pattern).map((part, index) =>
    terms.some((term) => term.toLowerCase() === part.toLowerCase()) ? (
      <mark key={index} className="rounded-sm bg-warning-soft px-0.5 font-medium text-warning-text">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

type SearchResultsProps = {
  initialQuery?: string;
  results?: ReadonlyArray<SearchResult>;
  className?: string;
};

function SearchResults({ initialQuery = "rinnovo", results = corpus, className }: SearchResultsProps) {
  const id = useId();
  const [query, setQuery] = useState(initialQuery);
  const [kinds, setKinds] = useState<ReadonlySet<ResultKind>>(new Set());
  const [sort, setSort] = useState<"rilevanza" | "recenti">("rilevanza");

  const matches = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return results.filter((result) => terms.every((term) => `${result.title} ${result.snippet}`.toLowerCase().includes(term)));
  }, [query, results]);

  const visible = useMemo(() => {
    const filtered = matches.filter((result) => kinds.size === 0 || kinds.has(result.kind));
    return sort === "recenti" ? [...filtered].sort((a, b) => b.date.localeCompare(a.date)) : filtered;
  }, [matches, kinds, sort]);

  const toggle = (kind: ResultKind, checked: boolean) =>
    setKinds((current) => {
      const next = new Set(current);
      if (checked) next.add(kind);
      else next.delete(kind);
      return next;
    });

  return (
    <div data-slot="search-results" className={cn("flex flex-col gap-6 p-4 md:p-6", className)}>
      <div className="relative max-w-2xl">
        <label htmlFor={`${id}-q`} className="sr-only">
          Cerca nel workspace
        </label>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input
          id={`${id}-q`}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cerca clienti, documenti, ordini e messaggi…"
          className="h-12 w-full rounded-2xl border border-border bg-card pl-12 pr-4 text-body outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </div>
      <div className="grid gap-8 lg:grid-cols-[13rem_1fr]">
        <aside className="flex flex-col gap-3">
          <h2 className="text-footnote font-medium text-muted-foreground">Tipo</h2>
          {(Object.keys(kindMeta) as ResultKind[]).map((kind) => {
            const meta = kindMeta[kind];
            const count = matches.filter((result) => result.kind === kind).length;
            return (
              <label key={kind} className="flex items-center gap-2.5 text-body-sm">
                <Checkbox checked={kinds.has(kind)} onCheckedChange={(checked) => toggle(kind, checked === true)} />
                <meta.icon className="size-4 text-muted-foreground" aria-hidden="true" />
                {meta.label}
                <span className="ml-auto text-caption tabular-nums text-muted-foreground">{count}</span>
              </label>
            );
          })}
          {kinds.size > 0 && (
            <Button variant="link" size="sm" className="w-fit" onClick={() => setKinds(new Set())}>
              Rimuovi filtri
            </Button>
          )}
        </aside>
        <section aria-label="Risultati" className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-body-sm text-muted-foreground" aria-live="polite">
              {visible.length} {visible.length === 1 ? "risultato" : "risultati"}
              {query.trim() && (
                <>
                  {" "}
                  per <strong className="font-medium text-foreground">&ldquo;{query.trim()}&rdquo;</strong>
                </>
              )}
            </p>
            <SegmentedControl value={sort} onValueChange={setSort} size="sm" aria-label="Ordina per">
              <SegmentedControlItem value="rilevanza">Rilevanza</SegmentedControlItem>
              <SegmentedControlItem value="recenti">Più recenti</SegmentedControlItem>
            </SegmentedControl>
          </div>
          {visible.length === 0 ? (
            <Empty className="rounded-3xl border border-dashed border-border py-16">
              <EmptyHeader>
                <EmptyMedia>
                  <SearchX />
                </EmptyMedia>
                <EmptyTitle>Nessun risultato</EmptyTitle>
                <EmptyDescription>Prova con parole diverse o togli qualche filtro.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <motion.ul layout className="flex flex-col gap-2">
              <AnimatePresence initial={false} mode="popLayout">
                {visible.map((result) => {
                  const meta = kindMeta[result.kind];
                  return (
                    <motion.li key={result.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={spring.snappy}>
                      <a href={`#${result.id}`} className="flex gap-4 rounded-2xl border border-transparent p-4 outline-none transition-colors hover:border-border hover:bg-card focus-visible:border-border focus-visible:bg-card">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                          <meta.icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="flex min-w-0 flex-col gap-1">
                          <span className="text-body font-medium">
                            <Highlight text={result.title} query={query} />
                          </span>
                          <span className="text-body-sm text-muted-foreground">
                            <Highlight text={result.snippet} query={query} />
                          </span>
                          <span className="text-caption text-muted-foreground">
                            {meta.label} · {result.meta} · {new Date(`${result.date}T12:00:00`).toLocaleDateString("it-IT", { day: "numeric", month: "short" })}
                          </span>
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </motion.ul>
          )}
        </section>
      </div>
    </div>
  );
}

export { SearchResults };
export type { SearchResult };
