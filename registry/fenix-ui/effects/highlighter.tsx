"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type HighlightKind = "marker" | "underline" | "circle" | "box";

type HighlighterProps = {
  children: ReactNode;
  kind?: HighlightKind;
  color?: string;
  delay?: number;
  className?: string;
};

const paths: Record<Exclude<HighlightKind, "marker">, string> = {
  underline: "M2 30 C 40 26, 80 33, 120 28 S 180 26, 198 30",
  circle: "M100 4 C 160 4, 198 14, 196 22 C 194 32, 150 38, 100 37 C 40 37, 4 31, 4 21 C 4 10, 50 3, 108 6",
  box: "M4 5 L 196 3 L 197 36 L 3 37 Z",
};

function Highlighter({ children, kind = "marker", color = "var(--fenix-blue-9)", delay = 0, className }: HighlighterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });

  if (kind === "marker") {
    return (
      <span ref={ref} data-slot="highlighter" className={cn("relative isolate inline-block", className)}>
        <motion.span
          aria-hidden="true"
          className="absolute inset-x-[-0.15em] bottom-[0.05em] top-[0.45em] -z-10 origin-left rounded-[0.2em] opacity-35"
          style={{ background: color }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: inView ? 1 : 0 }}
          transition={{ ...spring.sheet, delay }}
        />
        {children}
      </span>
    );
  }

  return (
    <span ref={ref} data-slot="highlighter" className={cn("relative inline-block", className)}>
      {children}
      <svg aria-hidden="true" viewBox="0 0 200 40" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-[-6%] inset-y-[-12%] h-[124%] w-[112%] overflow-visible">
        <motion.path
          d={paths[kind]}
          fill="none"
          stroke={color}
          strokeWidth={kind === "underline" ? 3 : 2.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: inView ? 1 : 0 }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1], delay }}
        />
      </svg>
    </span>
  );
}

export { Highlighter };
