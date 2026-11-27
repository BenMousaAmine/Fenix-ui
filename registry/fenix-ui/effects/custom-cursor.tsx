"use client";

import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import { springSpecs, toPhysics } from "@/registry/fenix-ui/lib/motion";

type CustomCursorProps = {
  scope?: RefObject<HTMLElement | null>;
  className?: string;
};

const follow = toPhysics(springSpecs.micro);

function CustomCursor({ scope, className }: CustomCursorProps) {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, follow);
  const sy = useSpring(y, follow);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<ReactNode>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduce.matches);
    sync();
    fine.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const target: HTMLElement | Window = scope?.current ?? window;
    const root = scope?.current ?? document.documentElement;
    root.style.cursor = "none";
    const onMove = (event: Event) => {
      const pointer = event as PointerEvent;
      x.set(pointer.clientX);
      y.set(pointer.clientY);
      setVisible(true);
      const element = (pointer.target as HTMLElement | null)?.closest<HTMLElement>("a, button, [data-cursor]");
      setHovering(Boolean(element));
      setLabel(element?.dataset.cursor ?? null);
    };
    const onLeave = () => setVisible(false);
    target.addEventListener("pointermove", onMove);
    target.addEventListener("pointerleave", onLeave);
    return () => {
      root.style.cursor = "";
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, scope, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      data-slot="custom-cursor"
      className={cn("pointer-events-none fixed left-0 top-0 z-[var(--fenix-z-tooltip)] flex items-center justify-center rounded-full border border-foreground/40 bg-foreground/10 text-caption font-medium text-background mix-blend-difference backdrop-blur-[2px]", className)}
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ width: label ? 72 : hovering ? 44 : 18, height: label ? 72 : hovering ? 44 : 18, opacity: visible ? 1 : 0, backgroundColor: label ? "var(--foreground)" : undefined }}
      transition={{ type: "spring", ...toPhysics(springSpecs.snappy) }}
    >
      {label}
    </motion.div>
  );
}

export { CustomCursor };
