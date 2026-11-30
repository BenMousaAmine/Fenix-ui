"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type ParallaxColumnsProps = {
  items: ReadonlyArray<ReactNode>;
  columns?: 2 | 3;
  distance?: number;
  className?: string;
};

function ParallaxColumns({ items, columns = 3, distance = 220, className }: ParallaxColumnsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const up = useTransform(scrollYProgress, [0, 1], [distance / 2, -distance]);
  const down = useTransform(scrollYProgress, [0, 1], [-distance / 2, distance]);
  const slow = useTransform(scrollYProgress, [0, 1], [distance / 4, -distance / 2]);
  const motions = [up, down, slow];
  const groups = Array.from({ length: columns }, (_, column) => items.filter((_, index) => index % columns === column));

  return (
    <div ref={ref} data-slot="parallax-columns" className={cn("grid items-start gap-4 overflow-hidden", columns === 3 ? "grid-cols-2 md:grid-cols-3" : "grid-cols-2", className)}>
      {groups.map((group, column) => (
        <motion.div key={column} style={reduce ? undefined : { y: motions[column] }} className={cn("flex flex-col gap-4", column === 2 && "hidden md:flex")}>
          {group.map((item, index) => (
            <div key={index}>{item}</div>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

export { ParallaxColumns };
