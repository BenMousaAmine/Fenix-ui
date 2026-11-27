"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type MaskRevealProps = {
  children: ReactNode;
  shape?: "circle" | "inset";
  className?: string;
};

function MaskReveal({ children, shape = "circle", className }: MaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const circle = useTransform(scrollYProgress, [0, 1], ["circle(8% at 50% 50%)", "circle(75% at 50% 50%)"]);
  const inset = useTransform(scrollYProgress, [0, 1], ["inset(30% 30% 30% 30% round 40px)", "inset(0% 0% 0% 0% round 24px)"]);
  return (
    <div ref={ref} data-slot="mask-reveal" className={cn("relative", className)}>
      <motion.div style={reduce ? undefined : { clipPath: shape === "circle" ? circle : inset }} className="size-full will-change-[clip-path]">
        {children}
      </motion.div>
    </div>
  );
}

export { MaskReveal };
