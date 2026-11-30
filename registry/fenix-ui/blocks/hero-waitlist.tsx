"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Aurora } from "@/registry/fenix-ui/effects/aurora";
import { Reveal } from "@/registry/fenix-ui/effects/reveal";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Avatar, AvatarFallback, AvatarGroup } from "@/registry/fenix-ui/ui/avatar";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";

type HeroWaitlistProps = {
  badge?: string;
  title?: ReactNode;
  description?: ReactNode;
  count?: number;
  onJoin?: (email: string) => Promise<void> | void;
  className?: string;
};

const hues = [262, 200, 320, 160];

function HeroWaitlist({
  badge = "Coming in March",
  title = "The assistant that answers your customers while you work",
  description = "Leave your email: we'll let you know as soon as we open access, and the first 500 sign-ups get three months free.",
  count = 1283,
  onJoin,
  className,
}: HeroWaitlistProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError(null);
    setState("loading");
    try {
      if (onJoin) await onJoin(email);
      else await new Promise((resolve) => setTimeout(resolve, 700));
      setState("done");
    } catch {
      setState("idle");
      setError("We couldn't sign you up. Try again in a moment.");
    }
  };

  return (
    <section data-slot="hero-waitlist" className={cn("relative isolate overflow-hidden py-28 sm:py-36", className)}>
      <Aurora className="absolute inset-x-0 top-0 -z-10 h-[30rem] opacity-50 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
      <BlockContainer className="flex flex-col items-center text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-footnote text-muted-foreground backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {badge}
          </span>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-8 max-w-3xl text-balance text-display tracking-tight">{title}</h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-body-lg text-muted-foreground">{description}</p>
        </Reveal>
        <Reveal delay={0.18} className="mt-10 w-full max-w-md">
          <AnimatePresence mode="wait" initial={false}>
            {state === "done" ? (
              <motion.div
                key="done"
                role="status"
                initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={spring.delight}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left shadow-sm"
              >
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring.delight, delay: 0.1 }} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-success-soft text-success-text">
                  <Check className="size-4" />
                </motion.span>
                <span className="flex flex-col">
                  <span className="text-body font-medium">You&apos;re on the list!</span>
                  <span className="text-footnote text-muted-foreground">You&apos;re number {(count + 1).toLocaleString("en-US", { useGrouping: "always" })}. We&apos;ll email you at {email}.</span>
                </span>
              </motion.div>
            ) : (
              <motion.form key="form" exit={{ opacity: 0, scale: 0.98 }} transition={spring.snappy} onSubmit={submit} noValidate className="flex flex-col gap-2">
                <div className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-1.5 shadow-sm sm:flex-row">
                  <label htmlFor={`${id}-email`} className="sr-only">
                    Email
                  </label>
                  <Input
                    id={`${id}-email`}
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className="h-11 border-0 bg-transparent shadow-none focus-visible:ring-0"
                  />
                  <Button type="submit" size="lg" loading={state === "loading"} className="shrink-0">
                    Join the waitlist
                    <ArrowRight />
                  </Button>
                </div>
                {error && (
                  <p id={`${id}-error`} className="text-left text-footnote text-danger-text">
                    {error}
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
        <Reveal delay={0.24} className="mt-6 flex items-center gap-3 text-footnote text-muted-foreground">
          <AvatarGroup>
            {["MR", "SB", "EL", "TP"].map((initials, index) => (
              <Avatar key={initials} size="sm" className="ring-2 ring-background">
                <AvatarFallback className="text-white" style={{ background: `oklch(0.6 0.16 ${hues[index]})` }}>
                  {initials}
                </AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
          <span>
            <strong className="font-medium text-foreground tabular-nums">{(state === "done" ? count + 1 : count).toLocaleString("en-US", { useGrouping: "always" })}</strong> people already on the list
          </span>
        </Reveal>
      </BlockContainer>
    </section>
  );
}

export { HeroWaitlist };
