"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { reveal } from "@/components/look/reveal";
import { readSavedLook, saveLook, type SavedLook } from "@/components/look/saved-look";
import { applyLiquidGlass } from "@/lib/liquid-glass";
import { glassSettings, lookById, sameSettings, siteCss, startLook, tourOrder, type Look, type LookId, type LookSettings } from "@/lib/looks";

type LookState = {
  look: Look;
  settings: LookSettings;
  edited: boolean;
  touring: boolean;
  choose: (id: LookId) => void;
  update: (patch: Partial<LookSettings>) => void;
  toggleDark: () => void;
  reset: () => void;
  startTour: () => void;
  stopTour: () => void;
  holdTour: (held: boolean) => void;
};

const LOOK_STYLE_ID = "fenix-look";
const tourStep = 3800;

const LookContext = createContext<LookState | null>(null);

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function useLook(): LookState {
  const state = useContext(LookContext);
  if (!state) throw new Error("useLook must be used inside LookProvider.");
  return state;
}

function plain(id: LookId): SavedLook {
  return { id, settings: lookById(id).settings };
}

function wear({ settings }: SavedLook) {
  const root = document.documentElement;
  const style = document.getElementById(LOOK_STYLE_ID);
  if (style) style.textContent = siteCss(settings);
  root.classList.toggle("dark", settings.dark);
  applyLiquidGlass(root, glassSettings(settings));
}

function LookProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [worn, setWorn] = useState<SavedLook>(() => plain(startLook));
  const [touring, setTouring] = useState(false);
  const [held, setHeld] = useState(false);
  const started = useRef(false);
  const look = lookById(worn.id);

  useBrowserLayoutEffect(() => wear(worn), [worn]);

  const change = useCallback((next: SavedLook, from: string) => (reduce ? setWorn(next) : reveal(() => setWorn(next), from)), [reduce]);

  const decide = useCallback((next: SavedLook) => {
    setTouring(false);
    saveLook(next);
  }, []);

  useEffect(() => {
    if (started.current || reduce === null) return;
    started.current = true;
    const saved = readSavedLook();
    if (saved) setWorn(saved);
    else if (!reduce) setTouring(true);
  }, [reduce]);

  useEffect(() => {
    if (!touring || held) return;
    const timer = window.setTimeout(() => {
      const next = tourOrder[tourOrder.indexOf(worn.id) + 1];
      if (!next) setTouring(false);
      change(plain(next ?? startLook), `[data-look="${next ?? startLook}"]`);
    }, tourStep);
    return () => window.clearTimeout(timer);
  }, [touring, held, worn.id, change]);

  const state = useMemo<LookState>(() => {
    function update(patch: Partial<LookSettings>) {
      const next = { id: worn.id, settings: { ...worn.settings, ...patch } };
      decide(next);
      setWorn(next);
    }

    function choose(id: LookId) {
      decide(plain(id));
      change(plain(id), `[data-look="${id}"]`);
    }

    function toggleDark() {
      const next = { id: worn.id, settings: { ...worn.settings, dark: !worn.settings.dark } };
      decide(next);
      change(next, "[data-mode-toggle]");
    }

    return {
      look,
      settings: worn.settings,
      edited: !sameSettings(worn.settings, look.settings),
      touring,
      choose,
      update,
      toggleDark,
      reset: () => choose(worn.id),
      startTour: () => setTouring(true),
      stopTour: () => setTouring(false),
      holdTour: setHeld,
    };
  }, [look, worn, touring, change, decide]);

  return <LookContext.Provider value={state}>{children}</LookContext.Provider>;
}

export { LOOK_STYLE_ID, LookProvider, useLook };
