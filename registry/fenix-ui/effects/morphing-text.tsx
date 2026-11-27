"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type MorphingTextProps = {
  words: ReadonlyArray<string>;
  interval?: number;
  className?: string;
};

function MorphingText({ words, interval = 2600, className }: MorphingTextProps) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % words.length), interval);
    return () => window.clearInterval(timer);
  }, [words.length, interval, reduce]);
  const word = words[index] ?? "";
  return (
    <span data-slot="morphing-text" className={cn("relative inline-grid place-items-center", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <svg aria-hidden="true" className="absolute size-0">
        <filter id={`morph-${id}`}>
          <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 255 -140" />
        </filter>
      </svg>
      <span aria-hidden="true" className="col-start-1 row-start-1 grid place-items-center" style={{ filter: `url(#morph-${id})` }}>
        <AnimatePresence initial={false}>
          <motion.span
            key={word}
            className="col-start-1 row-start-1 whitespace-nowrap"
            initial={{ opacity: 0, filter: "blur(12px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(12px)" }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          >
            {word}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}

export { MorphingText };
