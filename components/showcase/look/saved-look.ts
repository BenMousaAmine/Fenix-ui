"use client";

import { useMemo, useSyncExternalStore } from "react";
import { lookById, looks, siteCss, startLook, type LookId, type LookSettings } from "@/components/showcase/look/looks";
import { THEME_CSS_KEY } from "@/registry/fenix-ui/components/theme-script";

type SavedLook = { id: LookId; settings: LookSettings };

const savedKey = "fenix-site-look";
const savedEvent = "fenix-site-look-change";
const themeEvent = "fenix-theme-change";

function plainLook(id: LookId): SavedLook {
  return { id, settings: lookById(id).settings };
}

function subscribe(onChange: () => void) {
  window.addEventListener(savedEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(savedEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readRaw(): string {
  try {
    return window.localStorage.getItem(savedKey) ?? "";
  } catch {
    return "";
  }
}

function parseLook(raw: string): SavedLook {
  if (!raw) return plainLook(startLook);
  try {
    const value = JSON.parse(raw) as Partial<SavedLook>;
    const id = looks.find((look) => look.id === value.id)?.id ?? startLook;
    return { id, settings: { ...lookById(id).settings, ...value.settings } };
  } catch {
    return plainLook(startLook);
  }
}

function hasSavedLook(): boolean {
  return readRaw() !== "";
}

function saveLook(look: SavedLook) {
  try {
    window.localStorage.setItem(savedKey, JSON.stringify(look));
    window.localStorage.setItem(THEME_CSS_KEY, siteCss(look.settings));
  } catch {
    return;
  } finally {
    window.dispatchEvent(new Event(savedEvent));
    window.dispatchEvent(new Event(themeEvent));
  }
}

function useSavedLook(): SavedLook {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  return useMemo(() => parseLook(raw), [raw]);
}

export { hasSavedLook, plainLook, saveLook, useSavedLook };
export type { SavedLook };
