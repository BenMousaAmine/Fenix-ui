"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type StackItem = { id: string; content: ReactNode };

type CardStackProps = {
  items: ReadonlyArray<StackItem>;
  interval?: number;
  offset?: number;
  scale?: number;
  label?: string;
  className?: string;
};

function CardStack({ items, interval = 4000, offset = 12, scale = 0.06, label = "Pila di card", className }: CardStackProps) {
  const [order, setOrder] = useState(() => items.map((item) => item.id));
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const next = () => setOrder((current) => [...current.slice(1), ...current.slice(0, 1)]);

  useEffect(() => {
    if (reduce || paused || items.length < 2) return;
    const timer = window.setInterval(next, interval);
    return () => window.clearInterval(timer);
  }, [reduce, paused, interval, items.length]);

  const visible = order.slice(0, 4);

  return (
    <section
      aria-roledescription="pila"
      aria-label={label}
      data-slot="card-stack"
      className={cn("relative", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative" style={{ paddingTop: offset * (visible.length - 1) }}>
        {order.map((id) => {
          const item = items.find((entry) => entry.id === id);
          const depth = order.indexOf(id);
          if (!item) return null;
          const shown = depth < 4;
          return (
            <motion.div
              key={id}
              aria-hidden={depth > 0 || undefined}
              className={cn("rounded-3xl border border-border bg-card shadow-lg", depth === 0 ? "relative" : "absolute inset-x-0 bottom-0")}
              style={{ zIndex: items.length - depth, transformOrigin: "top center" }}
              initial={false}
              animate={{ y: -depth * offset, scale: 1 - depth * scale, opacity: shown ? 1 - depth * 0.12 : 0 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
            >
              <motion.div initial={false} animate={{ opacity: depth === 0 ? 1 : 0 }} transition={reduce ? { duration: 0 } : { duration: 0.2 }}>
                {item.content}
              </motion.div>
            </motion.div>
          );
        })}
      </div>
      <button
        type="button"
        onClick={next}
        aria-label="Card successiva"
        className="absolute -bottom-12 right-0 flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-xs outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <ChevronRight className="size-4" aria-hidden="true" />
      </button>
    </section>
  );
}

export { CardStack };
