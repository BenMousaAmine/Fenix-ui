"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type CoverFlowProps<T> = {
  items: ReadonlyArray<T>;
  renderItem: (item: T, active: boolean) => ReactNode;
  getKey: (item: T) => string;
  getLabel: (item: T) => string;
  initialIndex?: number;
  className?: string;
  itemClassName?: string;
};

function CoverFlow<T>({ items, renderItem, getKey, getLabel, initialIndex, className, itemClassName }: CoverFlowProps<T>) {
  const [active, setActive] = useState(initialIndex ?? Math.floor(items.length / 2));
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") setActive((value) => Math.min(items.length - 1, value + 1));
    if (event.key === "ArrowLeft") setActive((value) => Math.max(0, value - 1));
  };
  return (
    <div
      data-slot="cover-flow"
      role="listbox"
      aria-label="Cover flow"
      aria-activedescendant={`cover-${active}`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={cn("relative flex h-72 items-center justify-center overflow-hidden rounded-3xl outline-none perspective-[1400px] focus-visible:ring-3 focus-visible:ring-ring/50", className)}
    >
      {items.map((item, index) => {
        const offset = index - active;
        const distance = Math.abs(offset);
        return (
          <motion.button
            key={getKey(item)}
            id={`cover-${index}`}
            type="button"
            role="option"
            aria-selected={offset === 0}
            aria-label={getLabel(item)}
            tabIndex={-1}
            onClick={() => setActive(index)}
            className={cn("absolute aspect-square w-48 overflow-hidden rounded-2xl shadow-xl outline-none", itemClassName)}
            initial={false}
            animate={{
              x: `${offset * 58}%`,
              rotateY: offset === 0 ? 0 : offset > 0 ? -48 : 48,
              z: -distance * 140,
              scale: offset === 0 ? 1 : 0.86,
              opacity: distance > 3 ? 0 : 1,
            }}
            transition={spring.smooth}
            style={{ zIndex: 100 - distance }}
          >
            {renderItem(item, offset === 0)}
          </motion.button>
        );
      })}
    </div>
  );
}

export { CoverFlow };
