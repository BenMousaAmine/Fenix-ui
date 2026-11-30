"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type DynamicIslandProps = {
  view: string;
  children: ReactNode;
  label?: string;
  className?: string;
};

const morph = { type: "spring", stiffness: 380, damping: 32, mass: 0.9 } as const;

function DynamicIsland({ view, children, label = "Attività in corso", className }: DynamicIslandProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      layout={!reduce}
      transition={morph}
      role="status"
      aria-label={label}
      data-slot="dynamic-island"
      data-view={view}
      className={cn("relative mx-auto w-fit max-w-full overflow-hidden bg-black text-white shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)]", className)}
      style={{ borderRadius: 28 }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={view}
          layout={!reduce}
          initial={reduce ? false : { opacity: 0, scale: 0.92, filter: "blur(6px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={reduce ? undefined : { opacity: 0, scale: 0.92, filter: "blur(6px)" }}
          transition={morph}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

export { DynamicIsland };
