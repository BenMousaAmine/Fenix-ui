"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type AnimatedListProps<T extends { id: string }> = {
  items: ReadonlyArray<T>;
  render: (item: T) => ReactNode;
  max?: number;
  label?: string;
  className?: string;
};

function AnimatedList<T extends { id: string }>({ items, render, max = 5, label = "Aggiornamenti", className }: AnimatedListProps<T>) {
  const reduce = useReducedMotion();
  return (
    <ul aria-label={label} aria-live="polite" data-slot="animated-list" className={cn("flex flex-col gap-2", className)}>
      <AnimatePresence initial={false} mode="popLayout">
        {items.slice(0, max).map((item, index) => (
          <motion.li
            key={item.id}
            layout={!reduce}
            initial={reduce ? false : { opacity: 0, y: -16, scale: 0.94 }}
            animate={{ opacity: 1 - index * 0.06, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
          >
            {render(item)}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

export { AnimatedList };
