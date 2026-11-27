"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type ScrollExpandProps = {
  children: ReactNode;
  className?: string;
  from?: number;
};

function ScrollExpand({ children, className, from = 0.55 }: ScrollExpandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [from, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 16]);
  return (
    <div ref={ref} data-slot="scroll-expand" className={cn("flex justify-center", className)}>
      <motion.div style={reduce ? { borderRadius: 16 } : { scale, borderRadius: radius }} className="w-full origin-center overflow-hidden will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export { ScrollExpand };
