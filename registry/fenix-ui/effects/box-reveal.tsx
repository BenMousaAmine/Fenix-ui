"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type BoxRevealProps = {
  children: ReactNode;
  color?: string;
  delay?: number;
  className?: string;
};

function BoxReveal({ children, color = "var(--primary)", delay = 0, className }: BoxRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  return (
    <div ref={ref} data-slot="box-reveal" className={cn("relative w-fit overflow-hidden", className)}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ ...spring.smooth, delay: delay + 0.25 }}>
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-10"
        style={{ background: color }}
        initial={{ x: "0%" }}
        animate={inView ? { x: "101%" } : undefined}
        transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1], delay }}
      />
    </div>
  );
}

export { BoxReveal };
