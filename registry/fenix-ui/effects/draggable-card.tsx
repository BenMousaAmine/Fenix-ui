"use client";

import type { ReactNode, RefObject } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { gesture, spring } from "@/registry/fenix-ui/lib/motion";

type DraggableCardProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children?: ReactNode;
  constraints?: RefObject<HTMLElement | null>;
};

function DraggableCard({ className, constraints, children, ...props }: DraggableCardProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-slot="draggable-card"
      drag
      dragConstraints={constraints}
      dragElastic={gesture.elastic}
      dragTransition={{ power: 0.35, timeConstant: 260, bounceStiffness: 420, bounceDamping: 26 }}
      whileDrag={reduce ? undefined : { scale: 1.04, rotate: -2, boxShadow: "var(--fenix-shadow-xl)" }}
      whileHover={reduce ? undefined : { scale: 1.01 }}
      transition={spring.release}
      className={cn("cursor-grab touch-none select-none rounded-2xl border border-border bg-card shadow-md active:cursor-grabbing", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export { DraggableCard };
