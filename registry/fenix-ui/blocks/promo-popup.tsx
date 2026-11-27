"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Gift } from "lucide-react";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/registry/fenix-ui/ui/dialog";
import { Input } from "@/registry/fenix-ui/ui/input";

type PromoPopupProps = {
  trigger?: "exit" | "delay" | "manual";
  delayMs?: number;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  discount?: string;
  code?: string;
  expiresInMinutes?: number;
  storageKey?: string;
};

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function PromoPopup({ trigger = "exit", delayMs = 8000, open: controlledOpen, onOpenChange, discount = "15%", code = "BENVENUTO15", expiresInMinutes = 15, storageKey = "fenix-promo" }: PromoPopupProps) {
  const id = useId();
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const [email, setEmail] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [remaining, setRemaining] = useState(expiresInMinutes * 60);

  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
    if (!next) {
      try {
        window.sessionStorage.setItem(storageKey, "seen");
      } catch {
        setInternalOpen(false);
      }
    }
  };

  useEffect(() => {
    if (trigger === "manual") return;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(storageKey) === "seen";
    } catch {
      seen = false;
    }
    if (seen) return;
    if (trigger === "delay") {
      const timer = window.setTimeout(() => setInternalOpen(true), delayMs);
      return () => window.clearTimeout(timer);
    }
    const onLeave = (event: MouseEvent) => {
      if (event.clientY <= 0 && !event.relatedTarget) setInternalOpen(true);
    };
    document.addEventListener("mouseout", onLeave);
    return () => document.removeEventListener("mouseout", onLeave);
  }, [trigger, delayMs, storageKey]);

  useEffect(() => {
    if (!open) return;
    setRemaining(expiresInMinutes * 60);
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [open, expiresInMinutes]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setRevealed(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md overflow-hidden p-0">
        <div className="relative isolate flex flex-col items-center gap-2 overflow-hidden bg-fenix-black px-6 pb-8 pt-10 text-center text-fenix-white">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_50%_0%,oklch(0.62_0.22_262/0.9),transparent),radial-gradient(50%_60%_at_100%_100%,oklch(0.7_0.18_330/0.6),transparent)]" />
          <motion.span initial={{ rotate: -12, scale: 0.8 }} animate={{ rotate: 0, scale: 1 }} transition={spring.delight} className="flex size-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
            <Gift className="size-7" aria-hidden="true" />
          </motion.span>
          <DialogTitle className="mt-2 text-display-sm tracking-tight">−{discount} sul primo ordine</DialogTitle>
          <DialogDescription className="text-body-sm text-white/75">Lascia la tua email e ricevi subito il codice.</DialogDescription>
          <p className="mt-2 font-mono text-footnote tabular-nums text-white/80" aria-label={`L'offerta scade tra ${Math.floor(remaining / 60)} minuti`}>
            Scade tra {pad(Math.floor(remaining / 60))}:{pad(remaining % 60)}
          </p>
        </div>
        <div className="p-6">
          <AnimatePresence mode="wait" initial={false}>
            {revealed ? (
              <motion.div key="code" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={spring.delight} className="flex flex-col gap-3">
                <p className="text-center text-body-sm text-muted-foreground">Ecco il tuo codice, valido per 7 giorni:</p>
                <button type="button" onClick={copy} className="flex items-center justify-between rounded-2xl border-2 border-dashed border-primary bg-fenix-blue-3/50 px-5 py-4 font-mono text-title-sm tracking-widest outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                  {code}
                  <span className="flex items-center gap-1.5 font-sans text-footnote tracking-normal text-primary">
                    {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                    {copied ? "Copiato" : "Copia"}
                  </span>
                </button>
                <Button size="lg" onClick={() => setOpen(false)}>
                  Continua lo shopping
                </Button>
              </motion.div>
            ) : (
              <motion.form key="form" exit={{ opacity: 0 }} onSubmit={submit} noValidate className="flex flex-col gap-3">
                <label htmlFor={`${id}-email`} className="sr-only">
                  Email
                </label>
                <Input id={`${id}-email`} type="email" autoComplete="email" placeholder="nome@esempio.it" value={email} onChange={(event) => setEmail(event.target.value)} className="h-11" />
                <Button type="submit" size="lg">
                  Mostra il codice
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => setOpen(false)}>
                  No grazie, pago prezzo pieno
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { PromoPopup };
