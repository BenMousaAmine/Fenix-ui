"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Spinner } from "@/registry/fenix-ui/ui/spinner";

type MultiStepLoaderProps = {
  steps: ReadonlyArray<string>;
  current?: number;
  stepDuration?: number;
  running?: boolean;
  overlay?: boolean;
  onComplete?: () => void;
  onCancel?: () => void;
  title?: string;
  className?: string;
};

function MultiStepLoader({ steps, current, stepDuration = 1100, running = true, overlay = false, onComplete, onCancel, title = "Getting everything ready", className }: MultiStepLoaderProps) {
  const [auto, setAuto] = useState(0);
  const reduce = useReducedMotion();
  const index = current ?? auto;
  const done = index >= steps.length;
  const completeRef = useRef(onComplete);

  useEffect(() => {
    completeRef.current = onComplete;
  });

  useEffect(() => {
    if (current !== undefined || !running || done) return;
    const timer = window.setTimeout(() => setAuto((value) => value + 1), stepDuration);
    return () => window.clearTimeout(timer);
  }, [current, running, done, auto, stepDuration]);

  useEffect(() => {
    if (done) completeRef.current?.();
  }, [done]);

  const card = (
    <div
      role="status"
      aria-live="polite"
      aria-label={title}
      data-slot="multi-step-loader"
      data-material={overlay ? "frosted-thick" : undefined}
      className={cn("flex w-full max-w-sm flex-col gap-4 rounded-3xl p-5", !overlay && "border border-border bg-card shadow-sm", overlay && "shadow-2xl", className)}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-body font-semibold">{done ? "All set" : title}</p>
        {onCancel && !done && (
          <button type="button" aria-label="Cancel" onClick={onCancel} className="rounded-full p-1 text-muted-foreground outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
            <X className="size-4" />
          </button>
        )}
      </div>
      <ol className="flex flex-col gap-3">
        {steps.map((step, position) => {
          const state = position < index ? "done" : position === index ? "active" : "pending";
          return (
            <motion.li
              key={step}
              initial={false}
              animate={{ opacity: state === "pending" ? 0.45 : 1, x: state === "active" && !reduce ? 4 : 0 }}
              transition={spring.smooth}
              className="flex items-center gap-3 text-body-sm"
            >
              <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full", state === "done" ? "bg-success text-success-foreground" : state === "active" ? "bg-fenix-blue-3 text-primary" : "bg-muted text-muted-foreground")}>
                <AnimatePresence mode="popLayout" initial={false}>
                  {state === "done" ? (
                    <motion.span key="done" initial={reduce ? false : { scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={spring.release}>
                      <Check className="size-3.5 stroke-3" aria-hidden="true" />
                    </motion.span>
                  ) : state === "active" ? (
                    <motion.span key="active" initial={false}>
                      <Spinner className="size-3.5" label={step} />
                    </motion.span>
                  ) : (
                    <motion.span key="pending" className="size-1.5 rounded-full bg-current" />
                  )}
                </AnimatePresence>
              </span>
              <span className={cn(state === "active" && "font-medium")}>{step}</span>
            </motion.li>
          );
        })}
      </ol>
      <div className="h-1 overflow-hidden rounded-full bg-fenix-gray-5">
        <motion.div className="h-full rounded-full bg-primary" initial={false} animate={{ width: `${(Math.min(index, steps.length) / steps.length) * 100}%` }} transition={spring.smooth} />
      </div>
    </div>
  );

  if (!overlay) return card;
  return (
    <div className="fixed inset-0 z-[var(--fenix-z-modal)] flex items-center justify-center bg-[var(--fenix-material-scrim)] p-4" role="presentation">
      {card}
    </div>
  );
}

export { MultiStepLoader };
