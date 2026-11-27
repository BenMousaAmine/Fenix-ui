"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type AnnouncementBarProps = {
  badge?: string;
  message?: string;
  href?: string;
  linkLabel?: string;
  dismissible?: boolean;
  storageKey?: string | null;
  className?: string;
};

function AnnouncementBar({
  badge = "Novità",
  message = "Fenix 2.0 è arrivato: materiali liquid glass e nuove animazioni.",
  href = "#",
  linkLabel = "Scopri cosa cambia",
  dismissible = true,
  storageKey = "fenix-announcement",
  className,
}: AnnouncementBarProps) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!storageKey) return;
    try {
      if (window.localStorage.getItem(storageKey) === "closed") setOpen(false);
    } catch {
      setOpen(true);
    }
  }, [storageKey]);

  const close = () => {
    setOpen(false);
    if (!storageKey) return;
    try {
      window.localStorage.setItem(storageKey, "closed");
    } catch {
      setOpen(false);
    }
  };

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          data-slot="announcement-bar"
          role="region"
          aria-label="Annuncio"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={spring.smooth}
          className={cn("relative overflow-hidden bg-fenix-black text-fenix-white", className)}
        >
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_120%_at_50%_0%,color-mix(in_oklch,var(--fenix-blue-9)_45%,transparent),transparent)]" />
          <div className="relative mx-auto flex max-w-content items-center justify-center gap-3 px-12 py-2.5 text-footnote">
            <span className="hidden rounded-full bg-white/15 px-2 py-0.5 text-caption font-medium sm:inline">{badge}</span>
            <span className="truncate">{message}</span>
            <a href={href} className="group/link inline-flex shrink-0 items-center gap-1 font-medium underline-offset-4 hover:underline">
              {linkLabel}
              <ArrowRight className="size-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5" />
            </a>
          </div>
          {dismissible && (
            <button type="button" onClick={close} aria-label="Chiudi l'annuncio" className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-white/70 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-3 focus-visible:ring-white/40">
              <X className="size-4" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export { AnnouncementBar };
