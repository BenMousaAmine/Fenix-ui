"use client";

import { useRef, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type WavyTextProps = {
  text: string;
  amplitude?: number;
  radius?: number;
  className?: string;
};

function WavyText({ text, amplitude = 18, radius = 90, className }: WavyTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  const onMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduce || !ref.current) return;
    for (const letter of Array.from(ref.current.children) as HTMLElement[]) {
      const rect = letter.getBoundingClientRect();
      const distance = Math.abs(event.clientX - (rect.left + rect.width / 2));
      const strength = Math.exp(-(distance * distance) / (2 * radius * radius));
      letter.style.transform = `translateY(${-amplitude * strength}px) scaleY(${1 + strength * 0.25})`;
    }
  };

  const onLeave = () => {
    if (!ref.current) return;
    for (const letter of Array.from(ref.current.children) as HTMLElement[]) letter.style.transform = "";
  };

  return (
    <span data-slot="wavy-text" aria-label={text} className={cn("inline-block", className)} onPointerMove={onMove} onPointerLeave={onLeave}>
      <span ref={ref} aria-hidden="true">
        {Array.from(text).map((char, index) => (
          <span key={index} className="inline-block origin-bottom whitespace-pre transition-transform duration-[var(--fenix-duration-snappy)] ease-spring">
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}

export { WavyText };
