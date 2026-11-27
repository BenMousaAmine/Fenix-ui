"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, AtSign, Check, Globe, Rss, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Input } from "@/registry/fenix-ui/ui/input";

type FooterColumn = { title: string; links: ReadonlyArray<{ label: string; href: string; badge?: string }> };

type FooterProps = {
  brand?: string;
  tagline?: string;
  columns?: ReadonlyArray<FooterColumn>;
  legal?: string;
  bigWordmark?: boolean;
  className?: string;
};

const defaultColumns: ReadonlyArray<FooterColumn> = [
  { title: "Prodotto", links: [{ label: "Funzioni", href: "#" }, { label: "Prezzi", href: "#" }, { label: "Integrazioni", href: "#" }, { label: "Changelog", href: "#", badge: "Nuovo" }, { label: "Roadmap", href: "#" }] },
  { title: "Azienda", links: [{ label: "Chi siamo", href: "#" }, { label: "Lavora con noi", href: "#", badge: "5" }, { label: "Stampa", href: "#" }, { label: "Contatti", href: "#" }] },
  { title: "Risorse", links: [{ label: "Documentazione", href: "#" }, { label: "Guide", href: "#" }, { label: "Blog", href: "#" }, { label: "Centro assistenza", href: "#" }, { label: "Stato dei servizi", href: "#" }] },
  { title: "Legale", links: [{ label: "Privacy", href: "#" }, { label: "Termini", href: "#" }, { label: "Cookie", href: "#" }, { label: "Sicurezza", href: "#" }] },
];

function Footer({
  brand = "Fenix",
  tagline = "Il gestionale per chi vende, dal primo ordine al centesimo negozio.",
  columns = defaultColumns,
  legal = "Fenix Srl · P. IVA 00000000000",
  bigWordmark = true,
  className,
}: FooterProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setDone(true);
  };

  return (
    <footer data-slot="footer" className={cn("overflow-hidden border-t border-border pt-16", className)}>
      <BlockContainer>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="flex flex-col gap-6">
            <a href="#" className="flex w-fit items-center gap-2 text-title-sm font-semibold tracking-tight">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Zap className="size-4" aria-hidden="true" />
              </span>
              {brand}
            </a>
            <p className="max-w-xs text-body-sm text-muted-foreground">{tagline}</p>
            <form onSubmit={submit} noValidate className="flex max-w-sm flex-col gap-2">
              <label htmlFor={`${id}-email`} className="text-footnote font-medium">
                Ricevi le novità
              </label>
              <div className="flex gap-2">
                <Input id={`${id}-email`} type="email" autoComplete="email" placeholder="nome@azienda.it" value={email} onChange={(event) => setEmail(event.target.value)} disabled={done} />
                <button type="submit" disabled={done} aria-label={done ? "Iscritto" : "Iscriviti"} className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground outline-none transition-colors hover:bg-fenix-blue-10 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:bg-success-soft disabled:text-success-text">
                  {done ? <Check className="size-4" /> : <ArrowRight className="size-4" />}
                </button>
              </div>
              <span role="status" className="text-caption text-muted-foreground">
                {done ? "Iscritto, a presto!" : ""}
              </span>
            </form>
          </div>
          <nav aria-label="Link del sito" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <h2 className="text-footnote font-semibold">{column.title}</h2>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="inline-flex items-center gap-2 text-body-sm text-muted-foreground transition-colors hover:text-foreground">
                        {link.label}
                        {link.badge && <span className="rounded-full bg-fenix-blue-3 px-1.5 text-caption font-medium text-fenix-blue-11">{link.badge}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-border py-6 text-footnote text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {legal}
          </p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-fenix-green-9" aria-hidden="true" />
              Tutti i servizi funzionano
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="size-4" aria-hidden="true" />
              Italiano
            </span>
            <a href="#" aria-label="Feed RSS" className="transition-colors hover:text-foreground">
              <Rss className="size-4" />
            </a>
            <a href="#" aria-label="Scrivici" className="transition-colors hover:text-foreground">
              <AtSign className="size-4" />
            </a>
          </div>
        </div>
      </BlockContainer>
      {bigWordmark && (
        <p aria-hidden="true" className="-mb-[0.22em] select-none text-center text-[clamp(5rem,22vw,20rem)] font-bold leading-none tracking-tighter bg-linear-to-b from-muted to-transparent to-80% bg-clip-text text-transparent [-webkit-text-stroke:1px_var(--border)]">
          {brand}
        </p>
      )}
    </footer>
  );
}

export { Footer };
