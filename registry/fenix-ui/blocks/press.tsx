import { Award, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";

type Quote = { outlet: string; style: string; text: string };

type PressProps = {
  title?: string;
  quotes?: ReadonlyArray<Quote>;
  awards?: ReadonlyArray<{ title: string; year: string }>;
  className?: string;
};

function Press({
  title = "Ne parlano",
  quotes = [
    { outlet: "Il Quotidiano Digitale", style: "font-serif italic", text: "Lo strumento che le PMI italiane aspettavano da anni." },
    { outlet: "TECHWEEK", style: "font-mono uppercase tracking-widest", text: "Semplice come un foglio, potente come un ERP." },
    { outlet: "Startup Europa", style: "font-semibold tracking-tight", text: "Una delle dieci aziende da tenere d'occhio nel 2026." },
  ],
  awards = [
    { title: "Prodotto dell'anno", year: "2025" },
    { title: "Miglior esperienza d'uso", year: "2025" },
    { title: "Startup più promettente", year: "2024" },
  ],
  className,
}: PressProps) {
  return (
    <section data-slot="press" className={cn("py-20", className)}>
      <BlockContainer>
        <h2 className="text-center text-footnote font-medium uppercase tracking-widest text-muted-foreground">{title}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {quotes.map((quote) => (
            <figure key={quote.outlet} className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6">
              <blockquote className="text-body-lg text-pretty">&ldquo;{quote.text}&rdquo;</blockquote>
              <figcaption className={cn("mt-auto text-body-sm text-muted-foreground", quote.style)}>{quote.outlet}</figcaption>
            </figure>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {awards.map((award, index) => {
            const Icon = index === 0 ? Trophy : Award;
            return (
              <li key={award.title} className="flex items-center gap-3 rounded-2xl border border-border px-4 py-3">
                <Icon className="size-6 text-fenix-amber-9" aria-hidden="true" />
                <span className="flex flex-col">
                  <span className="text-body-sm font-medium">{award.title}</span>
                  <span className="text-caption text-muted-foreground">{award.year}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </BlockContainer>
    </section>
  );
}

export { Press };
