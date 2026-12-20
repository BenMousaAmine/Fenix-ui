"use client";

import { useEffect, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { Copy, Eye, EyeOff, Globe, Landmark, Lock, Nfc, ShoppingCart, Snowflake } from "lucide-react";
import { cn } from "@/lib/utils";
import { money } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Slider } from "@/registry/fenix-ui/ui/slider";
import { Switch } from "@/registry/fenix-ui/ui/switch";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Toggle = "online" | "contactless" | "atm" | "abroad";

const toggles: ReadonlyArray<{ id: Toggle; label: string; text: string; icon: LucideIcon }> = [
  { id: "online", label: "Online payments", text: "Websites and apps", icon: ShoppingCart },
  { id: "contactless", label: "Contactless", text: "Tap to pay", icon: Nfc },
  { id: "atm", label: "ATM withdrawals", text: "ATMs at home and abroad", icon: Landmark },
  { id: "abroad", label: "Use abroad", text: "Outside the United States", icon: Globe },
];

type CardControlsProps = {
  holder?: string;
  number?: string;
  expiry?: string;
  cvc?: string;
  hue?: number;
  spent?: number;
  defaultLimit?: number;
  onShowPin?: () => void;
  className?: string;
};

function PaymentCard({ holder, number, expiry, cvc, hue, frozen, revealed }: { holder: string; number: string; expiry: string; cvc: string; hue: number; frozen: boolean; revealed: boolean }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [10, -10]), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-12, 12]), { stiffness: 220, damping: 22 });
  const shine = useTransform([x, y], ([px, py]: Array<number>) => `radial-gradient(circle at ${(px ?? 0.5) * 100}% ${(py ?? 0.5) * 100}%, rgb(255 255 255 / 0.35), transparent 55%)`);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width);
    y.set((event.clientY - rect.top) / rect.height);
  };
  const reset = () => {
    x.set(0.5);
    y.set(0.5);
  };
  const last4 = number.replace(/\s/g, "").slice(-4);

  return (
    <div className="[perspective:900px]" onPointerMove={move} onPointerLeave={reset}>
      <motion.div
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, background: `linear-gradient(135deg, oklch(0.5 0.2 ${hue}), oklch(0.32 0.14 ${hue + 40}))` }}
        animate={{ filter: frozen ? "grayscale(0.9) brightness(0.9)" : "grayscale(0) brightness(1)" }}
        transition={spring.smooth}
        className="relative isolate aspect-[1.586] w-full max-w-sm overflow-hidden rounded-3xl p-6 text-white shadow-2xl [transform-style:preserve-3d]"
        role="img"
        aria-label={`Card ending in ${last4}${frozen ? ", frozen" : ""}`}
      >
        <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: shine }} />
        <span aria-hidden="true" className="absolute -bottom-16 -right-10 size-56 rounded-full bg-white/10" />
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="text-body-sm font-semibold tracking-wide">Fenix</span>
            <Nfc className="size-6 opacity-80" aria-hidden="true" />
          </div>
          <span aria-hidden="true" className="h-8 w-11 rounded-md bg-[linear-gradient(135deg,#f5d77a,#b8913a)]" />
          <div className="flex flex-col gap-2">
            <span className="whitespace-nowrap font-mono text-body tracking-[0.1em] tabular-nums sm:text-title-sm sm:tracking-[0.12em]">{revealed ? number : `•••• •••• •••• ${last4}`}</span>
            <span className="flex items-end justify-between gap-4 text-caption">
              <span className="flex flex-col">
                <span className="opacity-60">Cardholder</span>
                <span className="font-medium uppercase tracking-wide">{holder}</span>
              </span>
              <span className="flex gap-4">
                <span className="flex flex-col">
                  <span className="opacity-60">Expires</span>
                  <span className="font-mono">{revealed ? expiry : "••/••"}</span>
                </span>
                <span className="flex flex-col">
                  <span className="opacity-60">CVC</span>
                  <span className="font-mono">{revealed ? cvc : "•••"}</span>
                </span>
              </span>
            </span>
          </div>
        </div>
        <AnimatePresence>
          {frozen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={spring.smooth} aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-white/15 backdrop-blur-[3px]">
              <motion.span initial={{ scale: 0.4, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.4, rotate: 90 }} transition={spring.delight} className="flex size-16 items-center justify-center rounded-full bg-white/25 backdrop-blur">
                <Snowflake className="size-8" />
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function CardControls({ holder = "Emma Carter", number = "4242 4242 4242 4242", expiry = "08/28", cvc = "123", hue = 262, spent = 612.4, defaultLimit = 1500, onShowPin, className }: CardControlsProps) {
  const [frozen, setFrozen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [limit, setLimit] = useState(defaultLimit);
  const [enabled, setEnabled] = useState<Record<Toggle, boolean>>({ online: true, contactless: true, atm: true, abroad: false });

  useEffect(() => {
    if (!revealed) return;
    const timer = window.setTimeout(() => setRevealed(false), 10000);
    return () => window.clearTimeout(timer);
  }, [revealed]);

  const freeze = (next: boolean) => {
    setFrozen(next);
    if (next) setRevealed(false);
    toast(next ? "Card frozen. No payments will go through until you unfreeze it." : "Card unfrozen.");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(number.replace(/\s/g, ""));
      toast.success("Card number copied");
    } catch {
      toast.error("Couldn't copy");
    }
  };

  return (
    <section data-slot="card-controls" aria-label="Card controls" className={cn("grid gap-8 rounded-[2rem] border border-border bg-card p-6 lg:grid-cols-[minmax(0,24rem)_1fr]", className)}>
      <div className="flex flex-col items-center gap-4">
        <PaymentCard holder={holder} number={number} expiry={expiry} cvc={cvc} hue={hue} frozen={frozen} revealed={revealed} />
        <div className="grid w-full max-w-sm grid-cols-3 gap-2">
          <Button variant={frozen ? "primary" : "outline"} onClick={() => freeze(!frozen)} aria-pressed={frozen}>
            <Snowflake />
            {frozen ? "Unfreeze" : "Freeze"}
          </Button>
          <Button variant="outline" disabled={frozen} onClick={() => setRevealed((value) => !value)} aria-pressed={revealed}>
            {revealed ? <EyeOff /> : <Eye />}
            {revealed ? "Hide" : "Details"}
          </Button>
          <Button variant="outline" disabled={frozen || !revealed} onClick={() => void copy()}>
            <Copy />
            Copy
          </Button>
        </div>
        <p className="text-caption text-muted-foreground" aria-live="polite">
          {frozen ? "Card temporarily frozen" : revealed ? "Details hide automatically after 10 seconds" : "Move your pointer over the card"}
        </p>
      </div>
      <div className={cn("flex flex-col gap-6 transition-opacity", frozen && "pointer-events-none opacity-50")} aria-disabled={frozen || undefined}>
        <div className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <h3 className="text-body font-medium">Monthly spending limit</h3>
            <span className="text-body-sm tabular-nums">{money(limit)}</span>
          </div>
          <Slider value={limit} min={100} max={5000} step={50} onValueChange={(value) => setLimit(Array.isArray(value) ? (value[0] ?? limit) : value)} aria-label="Monthly spending limit" disabled={frozen} />
          <div className="flex justify-between text-caption text-muted-foreground">
            <span className="tabular-nums">Spent {money(spent)}</span>
            <span className="tabular-nums">Available {money(Math.max(0, limit - spent))}</span>
          </div>
        </div>
        <ul className="flex flex-col divide-y divide-border rounded-2xl border border-border">
          {toggles.map((toggle) => (
            <li key={toggle.id}>
              <label className="flex cursor-pointer items-center gap-3 px-4 py-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                  <toggle.icon className="size-4" aria-hidden="true" />
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="text-body-sm font-medium">{toggle.label}</span>
                  <span className="text-caption text-muted-foreground">{toggle.text}</span>
                </span>
                <Switch checked={enabled[toggle.id]} disabled={frozen} onCheckedChange={(checked) => setEnabled((current) => ({ ...current, [toggle.id]: checked }))} />
              </label>
            </li>
          ))}
        </ul>
        {onShowPin && (
          <Button variant="ghost" className="w-fit" disabled={frozen} onClick={onShowPin}>
            <Lock />
            Show PIN
          </Button>
        )}
      </div>
    </section>
  );
}

export { CardControls, PaymentCard };
