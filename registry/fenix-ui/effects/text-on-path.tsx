"use client";

import { useEffect, useId, useRef } from "react";
import { animate, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type TextOnPathProps = {
  text: string;
  path?: string;
  mode?: "loop" | "scroll";
  duration?: number;
  className?: string;
  viewBox?: string;
};

const defaultPath = "M 10,120 C 120,20 240,20 350,110 S 580,200 690,90";

function TextOnPath({ text, path = defaultPath, mode = "loop", duration = 14, className, viewBox = "0 0 700 220" }: TextOnPathProps) {
  const id = useId().replace(/:/g, "");
  const wrapper = useRef<HTMLDivElement>(null);
  const textPath = useRef<SVGTextPathElement>(null);
  const reduce = useReducedMotion();
  const loop = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: wrapper, offset: ["start end", "end start"] });
  const scrollOffset = useTransform(scrollYProgress, [0, 1], [-40, 60]);

  useEffect(() => {
    if (mode !== "loop" || reduce) return;
    const controls = animate(loop, [-50, 50], { duration, ease: "linear", repeat: Infinity });
    return () => controls.stop();
  }, [mode, reduce, duration, loop]);

  const apply = (value: number) => textPath.current?.setAttribute("startOffset", `${value}%`);
  useMotionValueEvent(loop, "change", (value) => mode === "loop" && apply(value));
  useMotionValueEvent(scrollOffset, "change", (value) => mode === "scroll" && apply(value));

  return (
    <div ref={wrapper} data-slot="text-on-path" className={cn("w-full", className)}>
      <svg viewBox={viewBox} role="img" aria-label={text} className="w-full overflow-visible">
        <path id={`path-${id}`} d={path} fill="none" stroke="var(--border)" strokeWidth={1} strokeDasharray="4 6" />
        <text className="fill-current text-[26px] font-semibold tracking-tight">
          <textPath ref={textPath} href={`#path-${id}`} startOffset="0%">
            {`${text} · ${text} · ${text}`}
          </textPath>
        </text>
      </svg>
    </div>
  );
}

export { TextOnPath };
