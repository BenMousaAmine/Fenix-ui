"use client";

import { useCallback, useEffect, useRef, useState, type ComponentProps } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const DEFAULT_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&*+-/=?@";

type ScrambleTextProps = Omit<ComponentProps<"span">, "children"> & {
  text: string;
  trigger?: "hover" | "mount" | "in-view";
  duration?: number;
  charset?: string;
};

function scrambleFrame(text: string, progress: number, charset: string): string {
  const revealed = Math.floor(text.length * progress);
  return Array.from(text, (char, index) => {
    if (char === " " || index < revealed) return char;
    return charset.charAt(Math.floor(Math.random() * charset.length));
  }).join("");
}

function ScrambleText({ className, text, trigger = "hover", duration = 700, charset = DEFAULT_CHARSET, onPointerEnter, onFocus, ...props }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);
  const [display, setDisplay] = useState(text);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });

  const run = useCallback(() => {
    if (reduce) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setDisplay(progress >= 1 ? text : scrambleFrame(text, progress, charset));
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [reduce, duration, text, charset]);

  useEffect(() => {
    if (trigger === "mount") run();
  }, [trigger, run]);

  useEffect(() => {
    if (trigger === "in-view" && inView) run();
  }, [trigger, inView, run]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <span
      ref={ref}
      data-slot="scramble-text"
      aria-label={text}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (trigger === "hover") run();
      }}
      onFocus={(event) => {
        onFocus?.(event);
        if (trigger === "hover") run();
      }}
      className={cn("inline-block font-mono tabular-nums", className)}
      {...props}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

export { ScrambleText };
