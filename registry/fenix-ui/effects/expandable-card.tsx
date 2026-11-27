"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type ExpandableCardProps = {
  preview: ReactNode;
  children: ReactNode;
  label: string;
  className?: string;
  panelClassName?: string;
  closeLabel?: string;
};

function ExpandableCard({ preview, children, label, className, panelClassName, closeLabel = "Chiudi" }: ExpandableCardProps) {
  const [open, setOpen] = useState(false);
  const layoutId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <motion.button
        ref={triggerRef}
        type="button"
        layoutId={layoutId}
        transition={spring.smooth}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={cn("block w-full overflow-hidden rounded-2xl border border-border bg-card text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      >
        {preview}
      </motion.button>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="expandable-backdrop"
              className="fixed inset-0 z-[var(--fenix-z-overlay)] bg-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={spring.effect}
              onClick={() => setOpen(false)}
            />
            <div className="pointer-events-none fixed inset-0 z-[var(--fenix-z-modal)] grid place-items-center p-4">
              <motion.div
                layoutId={layoutId}
                transition={spring.smooth}
                role="dialog"
                aria-modal="true"
                aria-label={label}
                data-material="frosted-thick"
                className={cn("pointer-events-auto relative max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-3xl", panelClassName)}
              >
                {preview}
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ ...spring.smooth, delay: 0.08 }}>
                  {children}
                </motion.div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/70 text-foreground outline-none backdrop-blur-md hover:bg-background focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <X className="size-4" />
                  <span className="sr-only">{closeLabel}</span>
                </button>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export { ExpandableCard };
