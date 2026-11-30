"use client";

import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type MorphingPopoverContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  id: string;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

const MorphingPopoverContext = createContext<MorphingPopoverContextValue | null>(null);

function useMorphingPopover(): MorphingPopoverContextValue {
  const context = useContext(MorphingPopoverContext);
  if (!context) throw new Error("I pezzi di MorphingPopover vanno usati dentro MorphingPopover.");
  return context;
}

const morph = { type: "spring", stiffness: 420, damping: 36, mass: 0.8 } as const;

function MorphingPopover({ children, className }: { children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const reduce = useReducedMotion();
  return (
    <MorphingPopoverContext.Provider value={{ open, setOpen, id, triggerRef }}>
      <MotionConfig transition={reduce ? { duration: 0 } : morph}>
        <div data-slot="morphing-popover" className={cn("relative inline-flex", className)}>
          {children}
        </div>
      </MotionConfig>
    </MorphingPopoverContext.Provider>
  );
}

function MorphingPopoverTrigger({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  const { open, setOpen, id, triggerRef } = useMorphingPopover();
  return (
    <motion.button
      ref={triggerRef}
      type="button"
      layoutId={`${id}-surface`}
      aria-expanded={open}
      aria-controls={`${id}-content`}
      aria-label={label}
      onClick={() => setOpen(true)}
      className={cn(
        "inline-flex h-9 items-center gap-2 border border-border bg-card px-3.5 text-body-sm font-medium shadow-xs outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-4",
        open && "invisible",
        className,
      )}
      style={{ borderRadius: 12 }}
    >
      <motion.span layoutId={`${id}-label`} className="inline-flex items-center gap-2">
        {children}
      </motion.span>
    </motion.button>
  );
}

function MorphingPopoverContent({ children, className, title }: { children: ReactNode; className?: string; title: string }) {
  const { open, setOpen, id, triggerRef } = useMorphingPopover();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const node = panel.current;
    const focusable = node?.querySelector<HTMLElement>("input, textarea, button, [tabindex]:not([tabindex='-1'])");
    focusable?.focus();
    const close = () => {
      setOpen(false);
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onPointer = (event: PointerEvent) => {
      if (node && !node.contains(event.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, setOpen, triggerRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          id={`${id}-content`}
          role="dialog"
          aria-label={title}
          layoutId={`${id}-surface`}
          data-material="frosted-thick"
          className={cn("absolute left-0 top-0 z-[var(--fenix-z-popover)] flex w-72 flex-col gap-3 overflow-hidden p-3 shadow-xl", className)}
          style={{ borderRadius: 18 }}
        >
          <motion.span layoutId={`${id}-label`} className="sr-only">
            {title}
          </motion.span>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.05 } }} exit={{ opacity: 0, transition: { duration: 0.08 } }}>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MorphingPopoverClose({ children, className }: { children: ReactNode; className?: string }) {
  const { setOpen, triggerRef } = useMorphingPopover();
  return (
    <button
      type="button"
      onClick={() => {
        setOpen(false);
        window.requestAnimationFrame(() => triggerRef.current?.focus());
      }}
      className={className}
    >
      {children}
    </button>
  );
}

export { MorphingPopover, MorphingPopoverClose, MorphingPopoverContent, MorphingPopoverTrigger };
