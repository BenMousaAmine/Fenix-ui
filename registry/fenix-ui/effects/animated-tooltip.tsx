"use client";

import { useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

export type TooltipPerson = { id: string; name: string; role: string; initials: string; color?: string };

type AnimatedTooltipProps = {
  people: ReadonlyArray<TooltipPerson>;
  className?: string;
};

function AnimatedTooltip({ people, className }: AnimatedTooltipProps) {
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const spring = { stiffness: 120, damping: 10 };
  const rotate = useSpring(useTransform(x, [-60, 60], [-28, 28]), spring);
  const translate = useSpring(useTransform(x, [-60, 60], [-30, 30]), spring);

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
  };

  return (
    <div data-slot="animated-tooltip" className={cn("flex items-center", className)}>
      {people.map((person) => {
        const open = active === person.id;
        const tooltipId = `tooltip-${person.id}`;
        return (
          <div key={person.id} className="relative -mr-3">
            <AnimatePresence>
              {open && (
                <motion.div
                  id={tooltipId}
                  role="tooltip"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.6 }}
                  animate={{ opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 12 } }}
                  exit={{ opacity: 0, y: 12, scale: 0.6 }}
                  style={reduce ? undefined : { translateX: translate, rotate }}
                  className="pointer-events-none absolute -top-16 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center whitespace-nowrap rounded-xl bg-foreground px-3 py-1.5 text-background shadow-xl"
                >
                  <span className="text-body-sm font-semibold">{person.name}</span>
                  <span className="text-caption opacity-75">{person.role}</span>
                  <span aria-hidden="true" className="absolute -bottom-px left-1/2 h-px w-1/2 -translate-x-1/2 bg-linear-to-r from-transparent via-fenix-cyan-7 to-transparent" />
                </motion.div>
              )}
            </AnimatePresence>
            <button
              type="button"
              aria-describedby={open ? tooltipId : undefined}
              aria-label={`${person.name}, ${person.role}`}
              onPointerEnter={() => setActive(person.id)}
              onPointerLeave={() => setActive(null)}
              onPointerMove={onPointerMove}
              onFocus={() => setActive(person.id)}
              onBlur={() => setActive(null)}
              className="relative flex size-12 items-center justify-center rounded-full border-2 border-background text-body-sm font-semibold text-white outline-none transition-transform duration-[var(--fenix-duration-snappy)] ease-spring hover:z-30 hover:scale-105 focus-visible:z-30 focus-visible:ring-3 focus-visible:ring-ring/60 motion-reduce:transition-none"
              style={{ background: person.color ?? "var(--primary)" }}
            >
              {person.initials}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export { AnimatedTooltip };
