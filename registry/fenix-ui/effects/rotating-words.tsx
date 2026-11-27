"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type RotatingWordsProps = {
  words: ReadonlyArray<string>;
  interval?: number;
  className?: string;
  wordClassName?: string;
};

function RotatingWords({ words, interval = 2400, className, wordClassName }: RotatingWordsProps) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % words.length), interval);
    return () => window.clearInterval(timer);
  }, [words.length, interval, reduce]);
  const word = words[index] ?? "";
  return (
    <motion.span data-slot="rotating-words" layout transition={spring.smooth} className={cn("relative inline-flex overflow-hidden align-bottom", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={word}
          aria-hidden="true"
          initial={{ y: "100%", opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(4px)" }}
          transition={spring.smooth}
          className={cn("inline-block whitespace-nowrap", wordClassName)}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

export { RotatingWords };
