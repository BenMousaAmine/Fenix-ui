"use client";

import { useRef, useState, type ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

export type SwipeAction = {
  id: string;
  label: string;
  icon: ReactNode;
  tone?: "neutral" | "primary" | "danger";
  onSelect: () => void;
};

const tones = {
  neutral: "bg-fenix-gray-9 text-white",
  primary: "bg-primary text-primary-foreground",
  danger: "bg-destructive text-destructive-foreground",
} as const;

const ACTION = 76;

type SwipeRowProps = {
  actions: ReadonlyArray<SwipeAction>;
  children: ReactNode;
  label: string;
  className?: string;
};

function SwipeRow({ actions, children, label, className }: SwipeRowProps) {
  const x = useMotionValue(0);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const width = actions.length * ACTION;
  const first = useRef<HTMLButtonElement>(null);
  const transition = reduce ? { duration: 0 } : spring.snappy;

  const settle = (next: boolean) => {
    setOpen(next);
    void animate(x, next ? -width : 0, transition);
  };

  return (
    <div data-slot="swipe-row" data-open={open || undefined} className={cn("relative overflow-hidden rounded-2xl bg-muted", className)}>
      <div className="absolute inset-y-0 right-0 flex" style={{ width }} aria-hidden={!open}>
        {actions.map((action, index) => (
          <button
            key={action.id}
            ref={index === 0 ? first : undefined}
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              action.onSelect();
              settle(false);
            }}
            className={cn("flex h-full flex-col items-center justify-center gap-1 text-caption font-medium outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-white/70 [&_svg]:size-4.5", tones[action.tone ?? "neutral"])}
            style={{ width: ACTION }}
          >
            {action.icon}
            {action.label}
          </button>
        ))}
      </div>
      <motion.div
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: -width, right: 0 }}
        dragElastic={{ left: 0.12, right: 0.02 }}
        dragMomentum={false}
        style={{ x }}
        onDragEnd={(_, info) => settle(x.get() < -width / 2 || info.velocity.x < -400)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) settle(false);
        }}
        className="relative flex touch-pan-y items-center gap-3 rounded-[inherit] bg-card px-4 py-3 ring-1 ring-inset ring-border"
      >
        <div className="min-w-0 flex-1">{children}</div>
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? `Chiudi le azioni per ${label}` : `Azioni per ${label}`}
          onClick={() => {
            settle(!open);
            if (!open) window.setTimeout(() => first.current?.focus(), 60);
          }}
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <MoreHorizontal className="size-4" aria-hidden="true" />
        </button>
      </motion.div>
    </div>
  );
}

export { SwipeRow };
