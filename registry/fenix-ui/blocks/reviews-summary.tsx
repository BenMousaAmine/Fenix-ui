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
  { id: "r1", author: "Emma C.", rating: 5, title: "Perfect for New York rain", text: "I wore it all October: not a drop gets through and it doesn't make you sweat. Fits perfectly.", date: "Nov 12, 2026", verified: true, helpful: 24, fit: "True to size" },
  { id: "r2", author: "Mark B.", rating: 4, title: "Great, but needs some breaking in", text: "The fabric is stiff for the first few days, then it softens. The pockets are super handy.", date: "Nov 3, 2026", verified: true, helpful: 11, fit: "True to size" },
  { id: "r3", author: "Sarah C.", rating: 5, title: "Top quality", text: "Perfect stitching and a gorgeous olive color, even nicer in person.", date: "Oct 28, 2026", verified: true, helpful: 8, fit: "Runs a bit large" },
  { id: "r4", author: "Luke F.", rating: 3, title: "Sleeves a bit short", text: "Well made, but with my long arms the sleeves are borderline.", date: "Oct 20, 2026", verified: false, helpful: 5, fit: "Runs small" },
  { id: "r5", author: "Elena M.", rating: 2, title: "The hood comes off too easily", text: "The hood buttons are weak. Everything else is fine.", date: "Oct 11, 2026", verified: true, helpful: 3 },
];

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("flex gap-0.5", className)} aria-label={`${value.toLocaleString("en-US")} out of 5`}>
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

function ReviewsSummary({ distribution = [141, 48, 15, 6, 4], reviews = defaultReviews, topics = [{ label: "Quality", score: 4.8 }, { label: "Fit", score: 4.4 }, { label: "Waterproofing", score: 4.9 }, { label: "Price", score: 4.1 }], className }: ReviewsSummaryProps) {
  const [filter, setFilter] = useState<number | null>(null);
  const [helpful, setHelpful] = useState<ReadonlySet<string>>(new Set());
  const total = distribution.reduce((sum, count) => sum + count, 0);
  const average = distribution.reduce((sum, count, index) => sum + count * (5 - index), 0) / total;
  const visible = useMemo(() => reviews.filter((review) => filter === null || review.rating === filter), [reviews, filter]);

  return (
    <section data-slot="reviews-summary" aria-label="Reviews" className={cn("grid gap-10 lg:grid-cols-[20rem_1fr]", className)}>
      <div className="flex flex-col gap-6">
        <div className="flex items-end gap-4">
          <span className="text-display-sm tabular-nums tracking-tight">{average.toLocaleString("en-US", { maximumFractionDigits: 1, minimumFractionDigits: 1 })}</span>
          <div className="flex flex-col gap-1 pb-2">
            <Stars value={average} />
            <span className="text-footnote text-muted-foreground">{total} reviews</span>
          </div>
        </div>
        <div className="flex flex-col gap-1.5" role="group" aria-label="Filter by rating">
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
              <dd className="text-body-sm font-semibold tabular-nums">{topic.score.toLocaleString("en-US")} / 5</dd>
            </div>
          ))}
        </dl>
        <Button variant="outline">
          <PenLine />
          Write a review
        </Button>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <p className="text-body-sm text-muted-foreground" aria-live="polite">
            {filter ? `${visible.length} ${filter}-star ${visible.length === 1 ? "review" : "reviews"}` : `Most helpful reviews`}
          </p>
          {filter && (
            <Button variant="link" size="sm" onClick={() => setFilter(null)}>
              Show all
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
                        Verified purchase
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
                      Helpful ({review.helpful + (voted ? 1 : 0)})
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
