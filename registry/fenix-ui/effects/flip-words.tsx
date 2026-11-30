"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type FlipWordsProps = {
  words: ReadonlyArray<string>;
  interval?: number;
  className?: string;
};

function FlipWords({ words, interval = 2600, className }: FlipWordsProps) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const word = words[index] ?? "";

  useEffect(() => {
    if (reduce || words.length < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), interval);
    return () => window.clearInterval(timer);
  }, [reduce, words.length, interval]);

  return (
    <motion.span layout={!reduce} data-slot="flip-words" className={cn("relative inline-flex overflow-hidden whitespace-nowrap rounded-xl bg-fenix-blue-3 px-3 align-bottom text-fenix-blue-11", className)} transition={{ type: "spring", stiffness: 380, damping: 32 }}>
      <span className="sr-only">{words.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={word} aria-hidden="true" className="inline-block">
          {Array.from(word).map((letter, position) => (
            <motion.span
              key={`${word}-${position}`}
              className="inline-block"
              initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { opacity: 0, y: -14, filter: "blur(8px)", transition: { duration: 0.18 } }}
              transition={{ delay: position * 0.03, type: "spring", stiffness: 420, damping: 30 }}
            >
              {letter === " " ? " " : letter}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

export { FlipWords };
