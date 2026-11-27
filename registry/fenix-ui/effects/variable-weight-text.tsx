"use client";

import { useRef, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type VariableWeightTextProps = {
  text: string;
  min?: number;
  max?: number;
  radius?: number;
  className?: string;
};

function VariableWeightText({ text, min = 300, max = 800, radius = 120, className }: VariableWeightTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  const update = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduce || !ref.current) return;
    for (const letter of Array.from(ref.current.children) as HTMLElement[]) {
      const rect = letter.getBoundingClientRect();
      const distance = Math.hypot(event.clientX - (rect.left + rect.width / 2), event.clientY - (rect.top + rect.height / 2));
      const strength = Math.max(0, 1 - distance / radius);
      letter.style.fontVariationSettings = `"wght" ${Math.round(min + (max - min) * strength)}`;
    }
  };

  const reset = () => {
    if (!ref.current) return;
    for (const letter of Array.from(ref.current.children) as HTMLElement[]) letter.style.fontVariationSettings = `"wght" ${min}`;
  };

  return (
    <span data-slot="variable-weight-text" aria-label={text} className={cn("inline-block", className)} onPointerMove={update} onPointerLeave={reset}>
      <span ref={ref} aria-hidden="true">
        {Array.from(text).map((char, index) => (
          <span key={index} className="inline-block whitespace-pre transition-[font-variation-settings] duration-150 ease-out" style={{ fontVariationSettings: `"wght" ${min}` }}>
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}

export { VariableWeightText };
