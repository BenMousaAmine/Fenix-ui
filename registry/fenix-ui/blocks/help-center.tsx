"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, BookOpen, CreditCard, FileQuestion, LifeBuoy, MessageCircle, Plug, Rocket, Search, ShieldCheck, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Pattern } from "@/registry/fenix-ui/effects/pattern";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { Kbd } from "@/registry/fenix-ui/ui/kbd";

type HelpCategory = { id: string; icon: LucideIcon; title: string; text: string; count: number };

type HelpArticle = { id: string; title: string; category: string; href: string };

type HelpCenterProps = {
  title?: string;
  categories?: ReadonlyArray<HelpCategory>;
  articles?: ReadonlyArray<HelpArticle>;
  className?: string;
};

const defaultCategories: ReadonlyArray<HelpCategory> = [
  { id: "inizio", icon: Rocket, title: "Primi passi", text: "Crea lo spazio, invita il team, importa i dati.", count: 14 },
  { id: "fatture", icon: CreditCard, title: "Piani e fatture", text: "Cambia piano, scarica le fatture, metodi di pagamento.", count: 9 },
  { id: "team", icon: Users, title: "Team e permessi", text: "Ruoli, inviti, accesso con SSO.", count: 11 },
  { id: "integrazioni", icon: Plug, title: "Integrazioni", text: "Shopify, gestionali, API e webhook.", count: 23 },
  { id: "sicurezza", icon: ShieldCheck, title: "Sicurezza", text: "Due fattori, registro attività, privacy.", count: 7 },
  { id: "guide", icon: BookOpen, title: "Guide avanzate", text: "Automazioni, report personalizzati, formule.", count: 18 },
];

const defaultArticles: ReadonlyArray<HelpArticle> = [
  { id: "a1", title: "Come importare clienti da un file Excel", category: "Primi passi", href: "#" },
  { id: "a2", title: "Invitare colleghi e assegnare i ruoli", category: "Team e permessi", href: "#" },
  { id: "a3", title: "Scaricare le fatture degli ultimi mesi", category: "Piani e fatture", href: "#" },
  { id: "a4", title: "Collegare il negozio Shopify", category: "Integrazioni", href: "#" },
  { id: "a5", title: "Attivare l'accesso a due fattori", category: "Sicurezza", href: "#" },
  { id: "a6", title: "Creare un'automazione per le scorte basse", category: "Guide avanzate", href: "#" },
  { id: "a7", title: "Cambiare il metodo di pagamento", category: "Piani e fatture", href: "#" },
  { id: "a8", title: "Ricevere i webhook per i nuovi ordini", category: "Integrazioni", href: "#" },
];

function HelpCenter({ title = "Come possiamo aiutarti?", categories = defaultCategories, articles = defaultArticles, className }: HelpCenterProps) {
  const id = useId();
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key !== "/" || target?.closest("input, textarea, [contenteditable='true']")) return;
      event.preventDefault();
      input.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (value.length < 2) return [];
    return articles.filter((article) => `${article.title} ${article.category}`.toLowerCase().includes(value)).slice(0, 6);
  }, [articles, query]);

  return (
    <div data-slot="help-center" className={cn("pb-24", className)}>
      <section className="relative isolate overflow-hidden border-b border-border bg-muted/40 py-20">
        <Pattern variant="dots" size={18} fade="radial" />
        <BlockContainer className="flex flex-col items-center text-center">
          <LifeBuoy className="size-10 text-primary" aria-hidden="true" />
          <h1 className="mt-6 text-balance text-display tracking-tight">{title}</h1>
          <div className="relative mt-8 w-full max-w-xl">
            <label htmlFor={`${id}-search`} className="sr-only">
              Cerca negli articoli
            </label>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              ref={input}
              id={`${id}-search`}
              type="search"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls={`${id}-results`}
              aria-autocomplete="list"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cerca: fatture, Shopify, permessi…"
              className="h-14 w-full rounded-2xl border border-border bg-card pl-12 pr-16 text-body shadow-sm outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            />
            {query.length === 0 && (
              <Kbd aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2">
                /
              </Kbd>
            )}
            <AnimatePresence>
              {query.trim().length >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={spring.snappy}
                  className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-border bg-popover text-left shadow-xl"
                >
                  {results.length > 0 ? (
                    <ul id={`${id}-results`} role="listbox" aria-label="Risultati">
                      {results.map((article) => (
                        <li key={article.id} role="option" aria-selected={false}>
                          <a href={article.href} className="flex items-center gap-3 px-4 py-3 outline-none transition-colors hover:bg-accent focus-visible:bg-accent">
                            <FileQuestion className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                            <span className="flex flex-col">
                              <span className="text-body-sm font-medium">{article.title}</span>
                              <span className="text-caption text-muted-foreground">{article.category}</span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p id={`${id}-results`} className="px-4 py-6 text-center text-body-sm text-muted-foreground">
                      Nessun articolo per &ldquo;{query}&rdquo;. Prova con un'altra parola o scrivici.
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </BlockContainer>
      </section>
      <BlockContainer className="mt-16">
        <h2 className="text-title">Sfoglia per argomento</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.id}>
              <a href={`#${category.id}`} className="group/category flex h-full gap-4 rounded-3xl border border-border bg-card p-6 outline-none transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:hover:translate-y-0">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-fenix-blue-3 text-fenix-blue-11">
                  <category.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-body font-medium">{category.title}</span>
                  <span className="text-body-sm text-muted-foreground">{category.text}</span>
                  <span className="mt-2 text-footnote text-primary">{category.count} articoli</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-16 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-title">Articoli più letti</h2>
            <ul className="mt-4 divide-y divide-border">
              {articles.slice(0, 6).map((article) => (
                <li key={article.id}>
                  <a href={article.href} className="group/article flex items-center justify-between gap-4 py-4 text-body-sm outline-none transition-colors hover:text-primary focus-visible:text-primary">
                    {article.title}
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover/article:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4 self-start rounded-3xl border border-border bg-card p-6">
            <MessageCircle className="size-6 text-primary" aria-hidden="true" />
            <h2 className="text-title-sm">Non trovi quello che cerchi?</h2>
            <p className="text-body-sm text-muted-foreground">Il team di supporto risponde in chat dal lunedì al venerdì, 9–19. Tempo medio di risposta: 6 minuti.</p>
            <a href="#" className={buttonVariants()}>
              Scrivi al supporto
            </a>
          </div>
        </div>
      </BlockContainer>
    </div>
  );
}

export { HelpCenter };
