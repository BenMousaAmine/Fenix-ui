"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type DrawTextProps = {
  text: string;
  duration?: number;
  strokeWidth?: number;
  className?: string;
};

function DrawText({ text, duration = 2.4, strokeWidth = 1.2, className }: DrawTextProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const width = Math.max(1, text.length) * 62;
  const drawn = reduce || inView;
  return (
    <svg ref={ref} data-slot="draw-text" viewBox={`0 0 ${width} 120`} role="img" aria-label={text} className={cn("h-auto w-full overflow-visible text-foreground", className)}>
      <motion.text
        x="50%"
        y="58%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="104"
        fontWeight="700"
        letterSpacing="-2"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeDasharray="1600"
        initial={reduce ? false : { strokeDashoffset: 1600, fillOpacity: 0 }}
        animate={drawn ? { strokeDashoffset: 0, fillOpacity: 1 } : { strokeDashoffset: 1600, fillOpacity: 0 }}
        transition={{ strokeDashoffset: { duration, ease: [0.65, 0, 0.35, 1] }, fillOpacity: { duration: 0.8, delay: duration * 0.75 } }}
        className="font-sans"
      >
        {text}
      </motion.text>
    </svg>
  );
}

export { DrawText };
