"use client";

import type { RefObject } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

type ScrollProgressProps = {
  container?: RefObject<HTMLElement | null>;
  target?: RefObject<HTMLElement | null>;
  fixed?: boolean;
  className?: string;
};

function ScrollProgress({ container, target, fixed = true, className }: ScrollProgressProps) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll(container ? { container } : target ? { target, offset: ["start start", "end end"] } : undefined);
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 32, mass: 0.4 });
  return (
    <motion.div
      aria-hidden="true"
      data-slot="scroll-progress"
      className={cn("left-0 right-0 top-0 z-[var(--fenix-z-sticky)] h-1 origin-left bg-linear-to-r from-primary via-fenix-purple-9 to-fenix-pink-9", fixed ? "fixed" : "sticky", className)}
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  );
}

export { ScrollProgress };
