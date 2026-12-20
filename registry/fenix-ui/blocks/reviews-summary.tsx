"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, PenLine, Star, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Review } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";

type ReviewsSummaryProps = {
  distribution: [number, number, number, number, number];
  reviews: ReadonlyArray<Review>;
  topics?: ReadonlyArray<{ label: string; score: number }>;
  onWriteReview?: () => void;
  className?: string;
};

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

function ReviewsSummary({ distribution, reviews, topics = [], onWriteReview, className }: ReviewsSummaryProps) {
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
        {onWriteReview && (
          <Button variant="outline" onClick={onWriteReview}>
            <PenLine />
            Write a review
          </Button>
        )}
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
