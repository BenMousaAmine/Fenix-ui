"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, PenLine, Star, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";

type Review = { id: string; author: string; rating: number; title: string; text: string; date: string; verified: boolean; helpful: number; fit?: string };

type ReviewsSummaryProps = {
  distribution?: [number, number, number, number, number];
  reviews?: ReadonlyArray<Review>;
  topics?: ReadonlyArray<{ label: string; score: number }>;
  className?: string;
};

const defaultReviews: ReadonlyArray<Review> = [
  { id: "r1", author: "Giulia R.", rating: 5, title: "Perfetta per la pioggia di Milano", text: "L'ho usata tutto ottobre: non passa una goccia e non fa sudare. Taglia giusta.", date: "12 nov 2026", verified: true, helpful: 24, fit: "Veste giusto" },
  { id: "r2", author: "Marco B.", rating: 4, title: "Bella ma serve un po' di rodaggio", text: "Il tessuto è rigido i primi giorni, poi si ammorbidisce. Le tasche sono comodissime.", date: "3 nov 2026", verified: true, helpful: 11, fit: "Veste giusto" },
  { id: "r3", author: "Sara C.", rating: 5, title: "Qualità altissima", text: "Cuciture perfette e colore oliva bellissimo, ancora più bello dal vivo.", date: "28 ott 2026", verified: true, helpful: 8, fit: "Veste un po' grande" },
  { id: "r4", author: "Luca F.", rating: 3, title: "Manica un po' corta", text: "Prodotto ben fatto, ma per le mie braccia lunghe la manica è al limite.", date: "20 ott 2026", verified: false, helpful: 5, fit: "Veste piccolo" },
  { id: "r5", author: "Elena M.", rating: 2, title: "Il cappuccio si stacca facilmente", text: "I bottoni del cappuccio sono deboli. Il resto va bene.", date: "11 ott 2026", verified: true, helpful: 3 },
];

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("flex gap-0.5", className)} aria-label={`${value.toLocaleString("it-IT")} su 5`}>
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.max(0, Math.min(1, value - index));
        return (
          <span key={index} className="relative inline-flex" aria-hidden="true">
            <Star className="size-4 text-fenix-gray-6" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className="size-4 fill-fenix-amber-9 text-fenix-amber-9" />
            </span>
          </span>
        );
      })}
    </span>
  );
}

function ReviewsSummary({ distribution = [141, 48, 15, 6, 4], reviews = defaultReviews, topics = [{ label: "Qualità", score: 4.8 }, { label: "Vestibilità", score: 4.4 }, { label: "Impermeabilità", score: 4.9 }, { label: "Prezzo", score: 4.1 }], className }: ReviewsSummaryProps) {
  const [filter, setFilter] = useState<number | null>(null);
  const [helpful, setHelpful] = useState<ReadonlySet<string>>(new Set());
  const total = distribution.reduce((sum, count) => sum + count, 0);
  const average = distribution.reduce((sum, count, index) => sum + count * (5 - index), 0) / total;
  const visible = useMemo(() => reviews.filter((review) => filter === null || review.rating === filter), [reviews, filter]);

  return (
    <section data-slot="reviews-summary" aria-label="Recensioni" className={cn("grid gap-10 lg:grid-cols-[20rem_1fr]", className)}>
      <div className="flex flex-col gap-6">
        <div className="flex items-end gap-4">
          <span className="text-display-sm tabular-nums tracking-tight">{average.toLocaleString("it-IT", { maximumFractionDigits: 1, minimumFractionDigits: 1 })}</span>
          <div className="flex flex-col gap-1 pb-2">
            <Stars value={average} />
            <span className="text-footnote text-muted-foreground">{total} recensioni</span>
          </div>
        </div>
        <div className="flex flex-col gap-1.5" role="group" aria-label="Filtra per stelle">
          {distribution.map((count, index) => {
            const stars = 5 - index;
            const active = filter === stars;
            return (
              <button
                key={stars}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(active ? null : stars)}
                className={cn("grid grid-cols-[2.5rem_1fr_2.5rem] items-center gap-3 rounded-lg px-2 py-1 text-footnote outline-none transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50", active && "bg-accent")}
              >
                <span className="flex items-center gap-1 tabular-nums">
                  {stars}
                  <Star className="size-3 fill-current" aria-hidden="true" />
                </span>
                <span className="h-2 overflow-hidden rounded-full bg-fenix-gray-5">
                  <motion.span className="block h-full rounded-full bg-fenix-amber-9" initial={{ width: 0 }} whileInView={{ width: `${(count / total) * 100}%` }} viewport={{ once: true }} transition={{ ...spring.smooth, delay: index * 0.05 }} />
                </span>
                <span className="text-right tabular-nums text-muted-foreground">{count}</span>
              </button>
            );
          })}
        </div>
        <dl className="grid grid-cols-2 gap-3">
          {topics.map((topic) => (
            <div key={topic.label} className="rounded-xl bg-muted/60 p-3">
              <dt className="text-caption text-muted-foreground">{topic.label}</dt>
              <dd className="text-body-sm font-semibold tabular-nums">{topic.score.toLocaleString("it-IT")} / 5</dd>
            </div>
          ))}
        </dl>
        <Button variant="outline">
          <PenLine />
          Scrivi una recensione
        </Button>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <p className="text-body-sm text-muted-foreground" aria-live="polite">
            {filter ? `${visible.length} recensioni da ${filter} stelle` : `Le recensioni più utili`}
          </p>
          {filter && (
            <Button variant="link" size="sm" onClick={() => setFilter(null)}>
              Mostra tutte
            </Button>
          )}
        </div>
        <ul className="flex flex-col divide-y divide-border">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((review) => {
              const voted = helpful.has(review.id);
              return (
                <motion.li key={review.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={spring.snappy} className="flex flex-col gap-2 py-5 first:pt-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Stars value={review.rating} />
                    <span className="text-body-sm font-medium">{review.title}</span>
                  </div>
                  <p className="text-body-sm text-muted-foreground">{review.text}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-muted-foreground">
                    <span className="font-medium text-foreground">{review.author}</span>
                    {review.verified && (
                      <span className="inline-flex items-center gap-1 text-success-text">
                        <BadgeCheck className="size-3.5" aria-hidden="true" />
                        Acquisto verificato
                      </span>
                    )}
                    {review.fit && <span>{review.fit}</span>}
                    <span>{review.date}</span>
                    <button
                      type="button"
                      aria-pressed={voted}
                      onClick={() => setHelpful((current) => { const next = new Set(current); if (next.has(review.id)) next.delete(review.id); else next.add(review.id); return next; })}
                      className="ml-auto inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 transition-colors hover:text-foreground aria-pressed:border-primary aria-pressed:text-primary"
                    >
                      <ThumbsUp className="size-3" aria-hidden="true" />
                      Utile ({review.helpful + (voted ? 1 : 0)})
                    </button>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}

export { ReviewsSummary, Stars };
