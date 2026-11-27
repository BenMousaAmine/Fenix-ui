"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { money } from "@/registry/fenix-ui/blocks/fintech-demo-data";

type AnimatedAmountProps = {
  value: number;
  currency?: string;
  hidden?: boolean;
  sign?: boolean;
  className?: string;
};

function AnimatedAmount({ value, currency = "EUR", hidden = false, sign = false, className }: AnimatedAmountProps) {
  const [display, setDisplay] = useState(value);
  const previous = useRef(value);
  const reduce = useReducedMotion();

  useEffect(() => {
    const from = previous.current;
    previous.current = value;
    if (reduce || from === value) {
      setDisplay(value);
      return;
    }
    const controls = animate(from, value, { duration: 0.6, ease: [0.22, 1, 0.36, 1], onUpdate: (latest) => setDisplay(Math.round(latest * 100) / 100) });
    return () => controls.stop();
  }, [value, reduce]);

  return (
    <span data-slot="animated-amount" className={cn("tabular-nums", className)}>
      {hidden ? <span aria-label="Importo nascosto">•••••</span> : money(display, currency, { sign })}
    </span>
  );
}

export { AnimatedAmount };
