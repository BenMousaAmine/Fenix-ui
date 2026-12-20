"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { ShaderBackground } from "@/registry/fenix-ui/effects/shader-background";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";

type ComingSoonProps = {
  brand?: string;
  title?: string;
  description?: string;
  launch?: Date;
  onJoin?: (email: string) => Promise<void> | void;
  className?: string;
};

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function partsUntil(target: number): Parts {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

function Digit({ value, label }: { value: number; label: string }) {
  const text = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-2">
      <span data-material="liquid-clear" className="relative flex h-20 w-18 items-center justify-center overflow-hidden rounded-2xl border-solid text-display-sm tabular-nums sm:h-24 sm:w-22 sm:text-display">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={text} initial={{ y: "-70%", opacity: 0, filter: "blur(6px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={{ y: "70%", opacity: 0, filter: "blur(6px)" }} transition={spring.snappy}>
            {text}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="text-caption uppercase tracking-widest text-white/60">{label}</span>
    </div>
  );
}

function ComingSoon({
  brand = "Fenix",
  title = "Something new is on the way",
  description = "We're getting the new version ready. Leave your email and you'll be among the first to try it.",
  launch,
  onJoin,
  className,
}: ComingSoonProps) {
  const id = useId();
  const [parts, setParts] = useState<Parts | null>(null);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "failed">("idle");

  const end = launch?.getTime();
  useEffect(() => {
    const target = end ?? Date.now() + 12 * 86_400_000 + 5 * 3_600_000;
    setParts(partsUntil(target));
    const timer = window.setInterval(() => setParts(partsUntil(target)), 1000);
    return () => window.clearInterval(timer);
  }, [end]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setState("loading");
    try {
      if (onJoin) await onJoin(email);
      else await new Promise((resolve) => setTimeout(resolve, 600));
      setState("done");
    } catch {
      setState("failed");
    }
  };

  return (
    <ShaderBackground data-slot="coming-soon" shader="grain-blob" colors={["#2b6bff", "#7c5cff", "#22b8cf"]} background="#05060d" className={cn("flex min-h-svh flex-col items-center justify-center px-[var(--fenix-gutter)] py-20 text-center text-fenix-white", className)}>
      <div aria-hidden="true" className="absolute inset-0 -z-[5] bg-[radial-gradient(ellipse_at_center,transparent,rgb(0_0_0/0.6))]" />
      <span className="flex items-center gap-2 text-title-sm font-semibold">
        <span className="flex size-8 items-center justify-center rounded-lg bg-white text-black">
          <Zap className="size-4" aria-hidden="true" />
        </span>
        {brand}
      </span>
      <h1 className="mt-10 max-w-3xl text-balance text-display-lg tracking-tight">{title}</h1>
      <p className="mt-6 max-w-xl text-pretty text-body-lg text-white/75">{description}</p>
      <div className="mt-12 flex gap-3 sm:gap-4" role="timer" aria-label={parts ? `${parts.days} ${parts.days === 1 ? "day" : "days"}, ${parts.hours} ${parts.hours === 1 ? "hour" : "hours"} and ${parts.minutes} ${parts.minutes === 1 ? "minute" : "minutes"} left` : "Countdown"}>
        <Digit value={parts?.days ?? 0} label="days" />
        <Digit value={parts?.hours ?? 0} label="hours" />
        <Digit value={parts?.minutes ?? 0} label="minutes" />
        <Digit value={parts?.seconds ?? 0} label="seconds" />
      </div>
      <div className="mt-12 w-full max-w-md">
        <AnimatePresence mode="wait" initial={false}>
          {state === "done" ? (
            <motion.p key="done" role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={spring.delight} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-body-sm backdrop-blur">
              <Check className="size-4" aria-hidden="true" />
              Perfect, we&apos;ll email you on launch day.
            </motion.p>
          ) : (
            <motion.form key="form" exit={{ opacity: 0 }} onSubmit={submit} noValidate data-material="liquid-regular" className="flex gap-2 rounded-2xl border-solid p-1.5">
              <label htmlFor={`${id}-email`} className="sr-only">
                Email
              </label>
              <input
                id={`${id}-email`}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                className="h-11 min-w-0 flex-1 bg-transparent px-3 text-body text-white outline-none placeholder:text-white/50"
              />
              <Button type="submit" size="lg" loading={state === "loading"} className="bg-white text-black hover:bg-white/90">
                Notify me
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
        {state === "failed" && (
          <p role="alert" className="text-footnote mt-3 text-center text-white">
            We couldn&apos;t add you to the list. Try again in a moment.
          </p>
        )}
      </div>
    </ShaderBackground>
  );
}

export { ComingSoon };
