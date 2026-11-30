"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const css = `::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}`;

const subscribe = () => () => undefined;

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

type ThemeTransitionToggleProps = {
  className?: string;
  duration?: number;
};

function ThemeTransitionToggle({ className, duration = 520 }: ThemeTransitionToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const dark = mounted && resolvedTheme === "dark";

  const toggle = (button: HTMLButtonElement) => {
    const next = dark ? "light" : "dark";
    const doc = document as ViewTransitionDocument;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduce) {
      setTheme(next);
      return;
    }
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = doc.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
    void transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
        { duration, easing: "cubic-bezier(0.32, 0.72, 0, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <>
      <style href="fenix-theme-transition" precedence="default">
        {css}
      </style>
      <button
        type="button"
        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        onClick={(event) => toggle(event.currentTarget)}
        className={cn(
          "fenix-press relative flex size-10 items-center justify-center overflow-hidden rounded-full border border-border bg-card text-foreground shadow-xs outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50",
          className,
        )}
      >
        <Sun aria-hidden="true" className={cn("absolute size-4.5 transition-[rotate,scale,opacity] duration-[var(--fenix-duration-smooth)] ease-spring", dark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100")} />
        <Moon aria-hidden="true" className={cn("absolute size-4.5 transition-[rotate,scale,opacity] duration-[var(--fenix-duration-smooth)] ease-spring", dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0")} />
      </button>
    </>
  );
}

export { ThemeTransitionToggle };
