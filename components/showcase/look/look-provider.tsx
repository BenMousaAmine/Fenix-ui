"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { lookById, lookGlass, sameSettings, siteCss, tourOrder, type Look, type LookId, type LookSettings } from "@/components/showcase/look/looks";
import { reveal } from "@/components/showcase/look/reveal";
import { hasSavedLook, plainLook, saveLook, useSavedLook, type SavedLook } from "@/components/showcase/look/saved-look";
import { THEME_STYLE_ID } from "@/registry/fenix-ui/components/theme-script";
import { useLiquidGlass } from "@/registry/fenix-ui/hooks/use-liquid-glass";
import { applyLiquidGlass, type LiquidGlassSettings } from "@/registry/fenix-ui/lib/liquid-glass";

type Mode = "light" | "dark" | "system";

type LookState = {
  look: Look;
  settings: LookSettings;
  dark: boolean;
  mode: Mode;
  glass: boolean;
  edited: boolean;
  touring: boolean;
  choose: (id: LookId) => void;
  update: (patch: Partial<LookSettings>) => void;
  setMode: (mode: Mode) => void;
  setGlass: (glass: boolean) => void;
  reset: () => void;
  offerTour: () => void;
  startTour: () => void;
  stopTour: () => void;
  holdTour: (held: boolean) => void;
};

const tourStep = 3800;

const LookContext = createContext<LookState | null>(null);

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const noSubscription = () => () => undefined;

function useLook(): LookState {
  const state = useContext(LookContext);
  if (!state) throw new Error("useLook must be used inside LookProvider.");
  return state;
}

function useHydrated(): boolean {
  return useSyncExternalStore(noSubscription, () => true, () => false);
}

function writeThemeCss(css: string) {
  const current = document.getElementById(THEME_STYLE_ID);
  if (current) {
    current.textContent = css;
    return;
  }
  const style = document.createElement("style");
  style.id = THEME_STYLE_ID;
  style.textContent = css;
  document.head.appendChild(style);
}

function paintMode(dark: boolean) {
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
}

function glassFor(look: Look, current: LiquidGlassSettings): LiquidGlassSettings {
  return look.glass ? lookGlass : { ...current, enabled: false };
}

function LookProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  const saved = useSavedLook();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [glassSettings, setGlassSettings] = useLiquidGlass();
  const [trial, setTrial] = useState<LookId | null>(null);
  const [touring, setTouring] = useState(false);
  const [held, setHeld] = useState(true);

  const tried = trial ? lookById(trial) : null;
  const worn: SavedLook = useMemo(() => (trial ? plainLook(trial) : saved), [trial, saved]);
  const look = lookById(worn.id);
  const savedDark = hydrated ? resolvedTheme === "dark" : look.dark;
  const dark = tried ? tried.dark : savedDark;
  const glass = tried ? tried.glass : glassSettings.enabled;

  useBrowserLayoutEffect(() => writeThemeCss(siteCss(worn.settings)), [worn]);

  useBrowserLayoutEffect(() => {
    if (!hydrated) return;
    paintMode(dark);
    applyLiquidGlass(document.documentElement, tried ? glassFor(tried, glassSettings) : glassSettings);
  }, [hydrated, dark, tried, glassSettings]);

  const animate = useCallback((update: () => void, from: string) => (reduce ? update() : reveal(update, from)), [reduce]);

  const keep = useCallback(
    (next: SavedLook, nextMode: Mode, nextGlass: LiquidGlassSettings) => {
      setTouring(false);
      setTrial(null);
      saveLook(next);
      setTheme(nextMode);
      setGlassSettings(nextGlass);
    },
    [setTheme, setGlassSettings],
  );

  const skipped = saved.id;
  useEffect(() => {
    if (!touring || held) return;
    const timer = window.setTimeout(() => {
      const order = tourOrder.filter((id) => id !== skipped);
      const next = order[trial ? order.indexOf(trial) + 1 : 0] ?? null;
      if (!next) setTouring(false);
      animate(() => setTrial(next), `[data-look="${next ?? skipped}"]`);
    }, tourStep);
    return () => window.clearTimeout(timer);
  }, [touring, held, trial, skipped, animate]);

  const offerTour = useCallback(() => {
    if (reduce || hasSavedLook() || window.self !== window.top) return;
    setTouring(true);
  }, [reduce]);

  const stopTour = useCallback(() => setTouring(false), []);

  const state = useMemo<LookState>(() => {
    const currentMode: Mode = tried ? (tried.dark ? "dark" : "light") : ((hydrated ? (theme as Mode | undefined) : undefined) ?? "dark");
    const currentGlass = tried ? glassFor(tried, glassSettings) : glassSettings;

    function choose(id: LookId) {
      const next = lookById(id);
      animate(() => keep(plainLook(id), next.dark ? "dark" : "light", glassFor(next, glassSettings)), `[data-look="${id}"]`);
    }

    return {
      look,
      settings: worn.settings,
      dark,
      mode: currentMode,
      glass,
      edited: !sameSettings(worn.settings, look.settings) || (hydrated && (dark !== look.dark || glass !== look.glass)),
      touring,
      choose,
      update: (patch) => keep({ id: worn.id, settings: { ...worn.settings, ...patch } }, currentMode, currentGlass),
      setMode: (mode) => animate(() => keep(worn, mode, currentGlass), "[data-mode-toggle]"),
      setGlass: (enabled) => keep(worn, currentMode, { ...(enabled && !currentGlass.enabled ? lookGlass : currentGlass), enabled }),
      reset: () => choose(worn.id),
      offerTour,
      startTour: () => setTouring(true),
      stopTour,
      holdTour: setHeld,
    };
  }, [animate, dark, glass, glassSettings, hydrated, keep, look, offerTour, stopTour, theme, touring, tried, worn]);

  return <LookContext.Provider value={state}>{children}</LookContext.Provider>;
}

export { LookProvider, useLook };
export type { Mode };
