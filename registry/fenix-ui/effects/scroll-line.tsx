"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

type ScrollLineProps = {
  path?: string;
  viewBox?: string;
  color?: string;
  width?: number;
  className?: string;
};

const defaultPath = "M 60 0 C 60 120, 340 120, 340 240 S 60 360, 60 480 S 340 600, 340 720";

function ScrollLine({ path = defaultPath, viewBox = "0 0 400 720", color = "var(--primary)", width = 3, className }: ScrollLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const pathLength = useSpring(scrollYProgress, { stiffness: 220, damping: 40 });
  return (
    <div ref={ref} data-slot="scroll-line" aria-hidden="true" className={cn("pointer-events-none", className)}>
      <svg viewBox={viewBox} className="size-full overflow-visible" fill="none" preserveAspectRatio="xMidYMid meet">
        <path d={path} stroke="var(--border)" strokeWidth={width} strokeLinecap="round" />
        <motion.path d={path} stroke={color} strokeWidth={width} strokeLinecap="round" style={reduce ? undefined : { pathLength }} />
      </svg>
    </div>
  );
}

export { ScrollLine };
