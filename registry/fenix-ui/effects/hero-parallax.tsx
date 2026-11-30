"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

export type ParallaxCard = { id: string; title: string; art: ReactNode };

type HeroParallaxProps = {
  cards: ReadonlyArray<ParallaxCard>;
  children?: ReactNode;
  className?: string;
};

function Row({ cards, x }: { cards: ReadonlyArray<ParallaxCard>; x?: MotionValue<number> }) {
  return (
    <motion.div style={x ? { x } : undefined} className="flex gap-6 md:gap-10">
      {cards.map((card) => (
        <motion.div key={card.id} whileHover={{ y: -12 }} className="group/card relative h-44 w-72 shrink-0 overflow-hidden rounded-2xl shadow-xl md:h-64 md:w-[26rem]">
          <div className="absolute inset-0">{card.art}</div>
          <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover/card:bg-black/50" />
          <span className="absolute bottom-4 left-4 text-body font-semibold text-white opacity-0 transition-opacity duration-300 group-hover/card:opacity-100">{card.title}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}

function HeroParallax({ cards, children, className }: HeroParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const physics = { stiffness: 300, damping: 30 };
  const forward = useSpring(useTransform(scrollYProgress, [0, 1], [0, 900]), physics);
  const backward = useSpring(useTransform(scrollYProgress, [0, 1], [0, -900]), physics);
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.2], [15, 0]), physics);
  const rotateZ = useSpring(useTransform(scrollYProgress, [0, 0.2], [20, 0]), physics);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.2], [0.25, 1]), physics);
  const y = useSpring(useTransform(scrollYProgress, [0, 0.2], [-560, 260]), physics);
  const third = Math.ceil(cards.length / 3);
  const rows = [cards.slice(0, third), cards.slice(third, third * 2), cards.slice(third * 2)];

  return (
    <div ref={ref} data-slot="hero-parallax" className={cn("relative flex flex-col overflow-hidden py-24 [perspective:1000px] [transform-style:preserve-3d]", reduce ? "h-auto" : "h-[260vh]", className)}>
      <div className="relative z-10 mx-auto w-full max-w-content px-[var(--fenix-gutter)]">{children}</div>
      <motion.div style={reduce ? undefined : { rotateX, rotateZ, translateY: y, opacity }} className="mt-16 flex flex-col gap-10">
        <Row cards={rows[0] ?? []} x={reduce ? undefined : forward} />
        <Row cards={rows[1] ?? []} x={reduce ? undefined : backward} />
        <Row cards={rows[2] ?? []} x={reduce ? undefined : forward} />
      </motion.div>
    </div>
  );
}

export { HeroParallax };
