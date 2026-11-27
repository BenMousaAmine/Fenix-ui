"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { UpgradeDialog } from "@/registry/fenix-ui/blocks/upgrade-dialog";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";

type TrialBannerProps = {
  daysLeft?: number;
  totalDays?: number;
  variant?: "bar" | "card";
  className?: string;
};

function Ring({ value }: { value: number }) {
  const circumference = 2 * Math.PI * 15;
  return (
    <svg viewBox="0 0 36 36" className="size-10 -rotate-90" aria-hidden="true">
      <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
      <motion.circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: circumference * (1 - value) }} transition={{ ...spring.smooth, delay: 0.2 }} />
    </svg>
  );
}

function TrialBanner({ daysLeft = 5, totalDays = 14, variant = "bar", className }: TrialBannerProps) {
  const [visible, setVisible] = useState(true);
  const [open, setOpen] = useState(false);
  const urgent = daysLeft <= 3;
  const text = daysLeft === 1 ? "Ultimo giorno di prova" : `Ti restano ${daysLeft} giorni di prova del piano Pro`;

  return (
    <>
      <AnimatePresence initial={false}>
        {visible && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={spring.smooth} className="overflow-hidden">
            {variant === "bar" ? (
              <div data-slot="trial-banner" role="region" aria-label="Prova gratuita" className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 text-body-sm", urgent ? "bg-warning-soft text-warning-text" : "bg-fenix-blue-3 text-fenix-blue-11", className)}>
                <Sparkles className="size-4 shrink-0" aria-hidden="true" />
                <p className="flex-1">
                  <strong className="font-semibold">{text}.</strong> Scegli un piano per non perdere webhook, automazioni e cronologia.
                </p>
                <Button size="sm" onClick={() => setOpen(true)}>
                  Scegli un piano
                </Button>
                <button type="button" aria-label="Chiudi l'avviso" onClick={() => setVisible(false)} className="flex size-7 items-center justify-center rounded-md hover:bg-black/5 dark:hover:bg-white/10">
                  <X className="size-4" />
                </button>
              </div>
            ) : (
              <div data-slot="trial-banner" role="region" aria-label="Prova gratuita" className={cn("relative flex flex-col gap-3 rounded-2xl border border-border bg-card p-4", className)}>
                <button type="button" aria-label="Chiudi l'avviso" onClick={() => setVisible(false)} className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
                  <X className="size-3.5" />
                </button>
                <div className="flex items-center gap-3">
                  <span className={cn("relative flex items-center justify-center", urgent ? "text-warning-text" : "text-primary")}>
                    <Ring value={daysLeft / totalDays} />
                    <span className="absolute text-footnote font-semibold tabular-nums">{daysLeft}</span>
                  </span>
                  <p className="pr-6 text-footnote">
                    <strong className="block text-body-sm font-semibold">{daysLeft === 1 ? "Ultimo giorno" : `${daysLeft} giorni rimasti`}</strong>
                    della prova del piano Pro
                  </p>
                </div>
                <Button size="sm" onClick={() => setOpen(true)}>
                  Scegli un piano
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <UpgradeDialog open={open} onOpenChange={setOpen} current="free" reason={`${text}. Dopo la prova tornerai al piano Free.`} />
    </>
  );
}

export { TrialBanner };
