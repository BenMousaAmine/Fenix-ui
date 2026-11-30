"use client";

import { useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { Check, ChevronsRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type SlideToConfirmProps = {
  label?: string;
  confirmedLabel?: string;
  onConfirm?: () => void;
  className?: string;
};

const HANDLE = 48;

function SlideToConfirm({ label = "Scorri per confermare", confirmedLabel = "Confermato", onConfirm, className }: SlideToConfirmProps) {
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();
  const range = () => Math.max(0, (track.current?.clientWidth ?? 0) - HANDLE - 8);
  const textOpacity = useTransform(x, (value) => 1 - Math.min(1, value / Math.max(range(), 1)) * 1.4);
  const fill = useTransform(x, (value) => value + HANDLE);

  const confirm = () => {
    if (done) return;
    setDone(true);
    void animate(x, range(), reduce ? { duration: 0 } : spring.snappy);
    onConfirm?.();
  };

  const reset = () => {
    setDone(false);
    void animate(x, 0, reduce ? { duration: 0 } : spring.release);
  };

  return (
    <div
      ref={track}
      data-slot="slide-to-confirm"
      data-done={done || undefined}
      className={cn("relative flex h-14 w-full max-w-sm select-none items-center overflow-hidden rounded-full bg-muted p-1 ring-1 ring-border", className)}
    >
      <motion.span aria-hidden="true" className="absolute inset-y-1 left-1 rounded-full bg-fenix-blue-4 data-[done]:bg-success-soft" style={{ width: fill }} data-done={done || undefined} />
      <motion.span aria-hidden="true" style={{ opacity: done ? 1 : textOpacity }} className="pointer-events-none absolute inset-0 flex items-center justify-center pl-12 text-body-sm font-medium text-muted-foreground">
        {done ? <span className="text-success-text">{confirmedLabel}</span> : <span>{label}</span>}
      </motion.span>
      <motion.button
        type="button"
        aria-label={done ? `${confirmedLabel}. Premi per annullare` : `${label}. Oppure premi Invio`}
        drag={done ? false : "x"}
        dragConstraints={track}
        dragElastic={0.04}
        dragMomentum={false}
        style={{ x }}
        onDragEnd={() => {
          if (x.get() > range() * 0.85) confirm();
          else void animate(x, 0, reduce ? { duration: 0 } : spring.release);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " " || event.key === "ArrowRight") {
            event.preventDefault();
            if (done) reset();
            else confirm();
          }
        }}
        onClick={() => {
          if (done) reset();
        }}
        className={cn(
          "relative z-[1] flex shrink-0 cursor-grab items-center justify-center rounded-full shadow-md outline-none ring-1 ring-black/5 focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing",
          done ? "bg-success text-success-foreground" : "bg-card text-primary",
        )}
        whileTap={reduce ? undefined : { scale: 0.95 }}
      >
        <span className="flex items-center justify-center" style={{ width: HANDLE, height: HANDLE }}>
          {done ? <Check className="size-5 stroke-3" aria-hidden="true" /> : <ChevronsRight className="size-5" aria-hidden="true" />}
        </span>
      </motion.button>
      <span className="sr-only" aria-live="polite">
        {done ? confirmedLabel : ""}
      </span>
    </div>
  );
}

export { SlideToConfirm };
