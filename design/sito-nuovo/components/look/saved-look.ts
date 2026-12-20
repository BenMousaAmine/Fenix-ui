import { lookById, looks, type LookId, type LookSettings } from "@/lib/looks";

type SavedLook = { id: LookId; settings: LookSettings };

const savedKey = "fenix-site-look";

function readSavedLook(): SavedLook | null {
  try {
    const value = JSON.parse(window.localStorage.getItem(savedKey) ?? "null") as SavedLook | null;
    if (!value || !looks.some((look) => look.id === value.id)) return null;
    return { id: value.id, settings: { ...lookById(value.id).settings, ...value.settings } };
  } catch {
    return null;
  }
}

function saveLook(look: SavedLook) {
  try {
    window.localStorage.setItem(savedKey, JSON.stringify(look));
  } catch {
    return;
  }
}

export { readSavedLook, saveLook };
export type { SavedLook };
