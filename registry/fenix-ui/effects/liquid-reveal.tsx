"use client";

import { useEffect, type ReactNode } from "react";
import { useAnimate, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";
import type { GlassOptics } from "@/registry/fenix-ui/lib/glass-optics";

type LiquidRevealProps = {
  children: ReactNode;
  size?: number;
  optics?: Partial<GlassOptics>;
  replay?: number;
  className?: string;
};

function LiquidReveal({ children, size = 128, optics, replay = 0, className }: LiquidRevealProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const inView = useInView(scope, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const corner = Math.round(size * 0.28);

  useEffect(() => {
    if (!inView) return;
    const blob = scope.current?.querySelector("[data-reveal=blob]");
    const mark = scope.current?.querySelector("[data-reveal=mark]");
    if (!blob || !mark) return;
    if (reduce) {
      void animate(blob, { scale: 1, borderRadius: `${corner}px` }, { duration: 0 });
      void animate(mark, { opacity: 1, scale: 1, filter: "blur(0px)" }, { duration: 0 });
      return;
    }
    const run = async () => {
      await Promise.all([animate(blob, { scale: 0.2, borderRadius: `${size / 2}px` }, { duration: 0 }), animate(mark, { opacity: 0, scale: 0.7, filter: "blur(10px)" }, { duration: 0 })]);
      await animate(blob, { scale: 1.12 }, { type: "spring", stiffness: 260, damping: 14 });
      await animate(blob, { scale: 1, borderRadius: `${corner}px` }, { type: "spring", stiffness: 300, damping: 22 });
      await animate(mark, { opacity: 1, scale: 1, filter: "blur(0px)" }, { type: "spring", stiffness: 320, damping: 24 });
    };
    void run();
  }, [inView, reduce, replay, animate, scope, size, corner]);

  return (
    <div ref={scope} data-slot="liquid-reveal" className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <div data-reveal="blob" className="absolute inset-0 overflow-hidden will-change-transform" style={{ borderRadius: corner, transform: "scale(0.2)" }}>
        <GlassSurface radius={corner} optics={{ thickness: size * 0.22, bevel: size * 0.3, dispersion: 0.4, specular: 0.7, ...optics }} className="size-full" />
      </div>
      <div data-reveal="mark" className="relative flex items-center justify-center" style={{ opacity: 0 }}>
        {children}
      </div>
    </div>
  );
}

export { LiquidReveal };
