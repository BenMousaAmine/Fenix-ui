"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Brain, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { ShimmerText } from "@/registry/fenix-ui/effects/shimmer-text";
import { spring } from "@/registry/fenix-ui/lib/motion";

type ReasoningPanelProps = {
  steps: ReadonlyArray<string>;
  seconds?: number;
  thinking?: boolean;
  defaultOpen?: boolean;
  className?: string;
};

function ReasoningPanel({ steps, seconds, thinking = false, defaultOpen = false, className }: ReasoningPanelProps) {
  const [open, setOpen] = useState(defaultOpen || thinking);
  const [elapsed, setElapsed] = useState(0);
  const [shown, setShown] = useState(thinking ? 1 : steps.length);

  useEffect(() => {
    if (!thinking) {
      setShown(steps.length);
      setOpen(defaultOpen);
      return;
    }
    setOpen(true);
    setElapsed(0);
    setShown(1);
    const started = Date.now();
    const clock = window.setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 250);
    const reveal = window.setInterval(() => setShown((current) => Math.min(steps.length, current + 1)), 700);
    return () => {
      window.clearInterval(clock);
      window.clearInterval(reveal);
    };
  }, [thinking, steps.length, defaultOpen]);

  const label = thinking ? `Sto ragionando… ${elapsed} s` : `Ha ragionato per ${seconds ?? elapsed} s`;

  return (
    <div data-slot="reasoning-panel" className={cn("flex flex-col", className)}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="flex w-fit items-center gap-1.5 rounded-lg py-1 text-footnote text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
        <Brain className={cn("size-4", thinking && "text-primary")} aria-hidden="true" />
        {thinking ? <ShimmerText duration={1.6}>{label}</ShimmerText> : <span>{label}</span>}
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring.smooth} className="overflow-hidden">
            <ol className="ml-2 mt-1 flex flex-col gap-2 border-l border-border py-1 pl-4">
              {steps.slice(0, shown).map((step, index) => (
                <motion.li key={step} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} transition={spring.snappy} className="relative text-footnote text-muted-foreground">
                  <span aria-hidden="true" className={cn("absolute -left-[1.3rem] top-1.5 size-1.5 rounded-full", thinking && index === shown - 1 ? "bg-primary" : "bg-fenix-gray-7")} />
                  {step}
                </motion.li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { ReasoningPanel };
