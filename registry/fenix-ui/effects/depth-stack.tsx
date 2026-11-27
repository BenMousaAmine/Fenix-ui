"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode, type WheelEvent } from "react";
import { motion } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type DepthStackProps<T> = {
  items: ReadonlyArray<T>;
  renderItem: (item: T) => ReactNode;
  getKey: (item: T) => string;
  className?: string;
  label?: string;
};

function DepthStack<T>({ items, renderItem, getKey, className, label = "Pila in profondità" }: DepthStackProps<T>) {
  const [active, setActive] = useState(0);
  const lastWheel = useRef(0);
  const go = (step: number) => setActive((value) => Math.max(0, Math.min(items.length - 1, value + step)));

  const onWheel = (event: WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastWheel.current < 450 || Math.abs(event.deltaY) < 12) return;
    lastWheel.current = now;
    go(event.deltaY > 0 ? 1 : -1);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") go(1);
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") go(-1);
  };

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div
        data-slot="depth-stack"
        role="group"
        aria-label={`${label}, ${active + 1} di ${items.length}`}
        tabIndex={0}
        onWheel={onWheel}
        onKeyDown={onKeyDown}
        className="relative size-full rounded-3xl outline-none perspective-[1200px] focus-visible:ring-3 focus-visible:ring-ring/50"
        style={{ marginTop: Math.min(items.length - 1, 3) * 16 }}
      >
        {items.map((item, index) => {
          const depth = index - active;
          const passed = depth < 0;
          return (
            <motion.div
              key={getKey(item)}
              className="absolute inset-0"
              aria-hidden={depth !== 0}
              initial={false}
              animate={{
                y: passed ? 60 : depth * -16,
                scale: passed ? 1.08 : 1 - depth * 0.06,
                opacity: passed ? 0 : depth > 3 ? 0 : 1 - depth * 0.18,
                filter: depth > 0 ? `blur(${Math.min(depth, 3)}px)` : "blur(0px)",
              }}
              transition={spring.smooth}
              style={{ zIndex: items.length - index, pointerEvents: depth === 0 ? "auto" : "none" }}
            >
              {renderItem(item)}
            </motion.div>
          );
        })}
      </div>
      <div className="flex flex-col gap-2">
        <button
          type="button"
          aria-label="Card precedente"
          onClick={() => go(-1)}
          disabled={active === 0}
          className="flex size-9 items-center justify-center rounded-full border border-border bg-card shadow-xs outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-40"
        >
          <ChevronUp className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Card successiva"
          onClick={() => go(1)}
          disabled={active === items.length - 1}
          className="flex size-9 items-center justify-center rounded-full border border-border bg-card shadow-xs outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-40"
        >
          <ChevronDown className="size-4" />
        </button>
      </div>
    </div>
  );
}

export { DepthStack };
