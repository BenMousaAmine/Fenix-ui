"use client";

import type { ComponentProps, PointerEvent, ReactNode } from "react";
import { motion, useAnimate } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type DirectionAwareCardProps = ComponentProps<"div"> & {
  overlay: ReactNode;
  overlayClassName?: string;
};

function edgeOffset(event: PointerEvent<HTMLDivElement>): { x: string; y: string } {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
  const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
  if (Math.abs(x) > Math.abs(y)) return { x: x > 0 ? "100%" : "-100%", y: "0%" };
  return { x: "0%", y: y > 0 ? "100%" : "-100%" };
}

function DirectionAwareCard({ className, overlay, overlayClassName, children, onPointerEnter, onPointerLeave, ...props }: DirectionAwareCardProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();

  const handleEnter = async (event: PointerEvent<HTMLDivElement>) => {
    onPointerEnter?.(event);
    const from = edgeOffset(event);
    await animate(scope.current, { x: from.x, y: from.y }, { duration: 0 });
    animate(scope.current, { x: "0%", y: "0%" }, spring.snappy);
  };

  const handleLeave = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    const to = edgeOffset(event);
    animate(scope.current, { x: to.x, y: to.y }, spring.snappy);
  };

  return (
    <div
      data-slot="direction-aware-card"
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      className={cn("relative isolate overflow-hidden rounded-2xl border border-border bg-card", className)}
      {...props}
    >
      {children}
      <motion.div ref={scope} initial={{ x: "0%", y: "100%" }} className={cn("absolute inset-0 z-10", overlayClassName)}>
        {overlay}
      </motion.div>
    </div>
  );
}

export { DirectionAwareCard };
