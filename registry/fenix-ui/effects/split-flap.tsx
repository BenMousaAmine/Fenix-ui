"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const CHARSET = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.-";

type SplitFlapProps = {
  text: string;
  className?: string;
  cellClassName?: string;
  stepMs?: number;
};

function SplitFlap({ text, className, cellClassName, stepMs = 55 }: SplitFlapProps) {
  const target = text.toUpperCase();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [chars, setChars] = useState(() => Array.from(target, () => " "));

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setChars(Array.from(target));
      return;
    }
    const timer = window.setInterval(() => {
      setChars((current) => {
        let done = true;
        const next = Array.from(target, (goal, index) => {
          const now = current[index] ?? " ";
          if (now === goal) return now;
          done = false;
          const position = CHARSET.indexOf(now);
          return CHARSET.charAt((position + 1) % CHARSET.length);
        });
        if (done) window.clearInterval(timer);
        return next;
      });
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [inView, reduce, target, stepMs]);

  return (
    <span ref={ref} data-slot="split-flap" aria-label={text} className={cn("inline-flex gap-1 font-mono", className)}>
      {chars.map((char, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={cn("relative inline-flex h-[1.5em] w-[1.1em] items-center justify-center overflow-hidden rounded-[0.18em] bg-fenix-black text-fenix-white perspective-[300px]", cellClassName)}
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-1/2 z-10 h-px bg-black/60" />
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span key={char} initial={{ rotateX: -90, opacity: 0.6 }} animate={{ rotateX: 0, opacity: 1 }} exit={{ rotateX: 90, opacity: 0 }} transition={{ duration: 0.06, ease: "linear" }} className="inline-block origin-center">
              {char === " " ? " " : char}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  );
}

export { SplitFlap };
