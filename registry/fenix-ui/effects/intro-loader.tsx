"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type IntroLoaderProps = {
  children?: ReactNode;
  duration?: number;
  once?: boolean;
  storageKey?: string;
  className?: string;
  label?: string;
};

function IntroLoader({ children, duration = 1600, once = true, storageKey = "fenix-intro", className, label = "Caricamento" }: IntroLoaderProps) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = once && window.sessionStorage.getItem(storageKey) === "1";
    } catch {
      seen = false;
    }
    if (seen) {
      setVisible(false);
      return;
    }
    const total = reduce ? 300 : duration;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const value = Math.min(1, (now - start) / total);
      setProgress(Math.round(value * 100));
      if (value < 1) frame = requestAnimationFrame(tick);
      else {
        try {
          window.sessionStorage.setItem(storageKey, "1");
        } catch {
          setVisible(false);
        }
        setVisible(false);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, once, storageKey, reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label={label}
          data-slot="intro-loader"
          className={cn("fixed inset-0 z-[var(--fenix-z-toast)] flex flex-col items-center justify-center gap-6 bg-fenix-black text-fenix-white", className)}
          exit={reduce ? { opacity: 0 } : { y: "-100%", transition: { duration: 0.7, ease: [0.77, 0, 0.175, 1] } }}
        >
          {children}
          <span className="font-mono text-display-sm tabular-nums">{progress}%</span>
          <span className="h-px w-48 overflow-hidden bg-white/20">
            <span className="block h-full bg-white" style={{ width: `${progress}%` }} />
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export { IntroLoader };
