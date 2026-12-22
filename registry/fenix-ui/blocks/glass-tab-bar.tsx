"use client";

import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";
import { spring } from "@/registry/fenix-ui/lib/motion";

export type GlassTab = {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: number;
};

type GlassTabBarProps = {
  items: ReadonlyArray<GlassTab>;
  value: string;
  onValueChange: (value: string) => void;
  action?: { label: string; icon: ReactNode; onSelect: () => void };
  label?: string;
  className?: string;
};

function GlassTabBar({ items, value, onValueChange, action, label = "Main", className }: GlassTabBarProps) {
  const id = useId();
  const reduce = useReducedMotion();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = items.length - 1;
    const targets: Record<string, number> = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    refs.current[target]?.focus();
  };

  return (
    <nav aria-label={label} className={cn("flex w-full items-center gap-2", className)}>
      <GlassSurface radius={32} optics={{ thickness: 22, bevel: 20, frost: 2, tint: 0.14 }} className="flex min-w-0 flex-1 items-center gap-0.5 p-1.5">
        {items.map((item, index) => {
          const active = item.id === value;
          return (
            <button
              key={item.id}
              ref={(node) => {
                refs.current[index] = node;
              }}
              type="button"
              aria-current={active ? "page" : undefined}
              onClick={() => onValueChange(item.id)}
              onKeyDown={(event) => move(event, index)}
              className={cn(
                "fenix-press relative flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-[1.6rem] px-2 py-1.5 text-caption outline-none transition-[scale,background-color,color] focus-visible:ring-3 focus-visible:ring-ring/50",
                active ? "font-semibold text-foreground [&_svg]:stroke-[2.5] [&_svg]:text-primary" : "text-foreground [&_svg]:stroke-[1.5]",
              )}
            >
              {active && (
                <motion.span
                  layoutId={`${id}-lens`}
                  transition={reduce ? { duration: 0 } : spring.snappy}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[inherit] bg-white/40 shadow-[inset_0_1px_0_rgb(255_255_255/0.7),0_6px_14px_-8px_rgb(0_0_0/0.3)] ring-1 ring-white/50 dark:bg-white/14 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_6px_14px_-8px_rgb(0_0_0/0.5)] dark:ring-white/15"
                />
              )}
              <span className="relative [&_svg]:size-5.5">
                {item.icon}
                {item.badge ? (
                  <span className="absolute -right-2.5 -top-1 min-w-4 rounded-full bg-fenix-red-9 px-1 text-center text-[0.625rem] font-semibold leading-4 text-white">{item.badge}</span>
                ) : null}
              </span>
              <span className="relative max-w-full truncate">{item.label}</span>
            </button>
          );
        })}
      </GlassSurface>
      {action && (
        <GlassSurface radius={30} optics={{ thickness: 22, bevel: 20, frost: 2, tint: 0.14 }} className="shrink-0">
          <button type="button" aria-label={action.label} onClick={action.onSelect} className="fenix-press flex size-15 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-5.5">
            {action.icon}
          </button>
        </GlassSurface>
      )}
    </nav>
  );
}

export { GlassTabBar };
