"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

type StickyStackProps = {
  items: ReadonlyArray<ReactNode>;
  top?: number;
  offset?: number;
  className?: string;
  itemClassName?: string;
};

function StackItem({ children, index, count, progress, top, offset, className }: { children: ReactNode; index: number; count: number; progress: MotionValue<number>; top: number; offset: number; className?: string }) {
  const start = index / count;
  const scale = useTransform(progress, [start, 1], [1, 1 - (count - index - 1) * 0.04]);
  const brightness = useTransform(progress, [start, 1], [1, 1 - (count - index - 1) * 0.06]);
  const filter = useTransform(brightness, (value) => `brightness(${value})`);
  return (
    <div className="sticky flex h-[70vh] min-h-80 items-start justify-center" style={{ top: top + index * offset }}>
      <motion.div style={{ scale, filter, transformOrigin: "top center" }} className={cn("w-full origin-top", className)}>
        {children}
      </motion.div>
    </div>
  );
}

function StickyStack({ items, top = 96, offset = 24, className, itemClassName }: StickyStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} data-slot="sticky-stack" className={cn("relative", className)}>
      {items.map((item, index) => (
        <StackItem key={index} index={index} count={items.length} progress={scrollYProgress} top={top} offset={offset} className={itemClassName}>
          {item}
        </StackItem>
      ))}
    </div>
  );
}

export { StickyStack };
