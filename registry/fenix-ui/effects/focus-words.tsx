"use client";

import { useEffect, useId, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type FocusWordsProps = {
  text: string;
  interval?: number;
  blur?: number;
  color?: string;
  className?: string;
};

function FocusWords({ text, interval = 1400, blur = 4, color = "var(--primary)", className }: FocusWordsProps) {
  const words = text.split(" ");
  const id = useId();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % words.length), interval);
    return () => window.clearInterval(timer);
  }, [words.length, interval, reduce]);

  return (
    <LayoutGroup id={id}>
      <span data-slot="focus-words" aria-label={text} className={cn("inline-flex flex-wrap gap-x-[0.3em]", className)}>
        {words.map((word, index) => {
          const focused = reduce || index === active;
          return (
            <span key={index} aria-hidden="true" className="relative inline-block px-[0.12em]">
              <span className="transition-[filter,opacity] duration-[var(--fenix-duration-smooth)] ease-spring" style={{ filter: focused ? "blur(0px)" : `blur(${blur}px)`, opacity: focused ? 1 : 0.55 }}>
                {word}
              </span>
              {!reduce && index === active && (
                <motion.span layoutId="focus-frame" transition={spring.smooth} className="pointer-events-none absolute inset-[-0.08em] rounded-[0.15em] border-2" style={{ borderColor: color }} />
              )}
            </span>
          );
        })}
      </span>
    </LayoutGroup>
  );
}

export { FocusWords };
