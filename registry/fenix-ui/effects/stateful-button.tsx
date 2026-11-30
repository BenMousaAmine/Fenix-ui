"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { buttonVariants, type ButtonProps } from "@/registry/fenix-ui/ui/button";
import { Spinner } from "@/registry/fenix-ui/ui/spinner";

type State = "idle" | "loading" | "success" | "error";

type StatefulButtonProps = {
  action: () => Promise<unknown>;
  children: ReactNode;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  resetAfter?: number;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
};

function StatefulButton({ action, children, loadingLabel = "One moment…", successLabel = "Done", errorLabel = "Try again", resetAfter = 1800, variant, size, className }: StatefulButtonProps) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<number | undefined>(undefined);
  const reduce = useReducedMotion();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const run = async () => {
    if (state === "loading") return;
    window.clearTimeout(timer.current);
    setState("loading");
    try {
      await action();
      setState("success");
    } catch {
      setState("error");
    }
    timer.current = window.setTimeout(() => setState("idle"), resetAfter);
  };

  const content: Record<State, ReactNode> = {
    idle: children,
    loading: (
      <>
        <Spinner label={loadingLabel} />
        {loadingLabel}
      </>
    ),
    success: (
      <>
        <Check className="stroke-3" aria-hidden="true" />
        {successLabel}
      </>
    ),
    error: (
      <>
        <X className="stroke-3" aria-hidden="true" />
        {errorLabel}
      </>
    ),
  };

  return (
    <motion.button
      type="button"
      layout={!reduce}
      transition={spring.snappy}
      onClick={() => void run()}
      aria-busy={state === "loading" || undefined}
      data-state={state}
      className={cn(
        buttonVariants({ variant, size }),
        "overflow-hidden",
        state === "success" && "bg-success text-success-foreground hover:bg-success",
        state === "error" && "bg-destructive text-destructive-foreground hover:bg-destructive",
        className,
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={state}
          initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(4px)" }}
          transition={spring.snappy}
          className="inline-flex items-center gap-2"
        >
          {content[state]}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {state === "success" ? successLabel : state === "error" ? errorLabel : ""}
      </span>
    </motion.button>
  );
}

export { StatefulButton };
