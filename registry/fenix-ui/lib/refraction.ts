export const REFRACTION_MAX_AREA = 720_000;

export const REFRACTION_BLOCKING_QUERIES = [
  "(prefers-reduced-transparency: reduce)",
  "(prefers-contrast: more)",
  "(forced-colors: active)",
] as const;

type NavigatorWithBrands = Navigator & {
  userAgentData?: { brands: ReadonlyArray<{ brand: string }> };
};

function isChromium(): boolean {
  const brands = (navigator as NavigatorWithBrands).userAgentData?.brands ?? [];
  return brands.some((entry) => entry.brand === "Chromium");
}

export function canRefract(root: HTMLElement): boolean {
  if (!isChromium()) return false;
  if (root.dataset.transparency === "reduced") return false;
  return !REFRACTION_BLOCKING_QUERIES.some((query) => window.matchMedia(query).matches);
}

export function syncRefraction(root: HTMLElement): void {
  root.dataset.refraction = canRefract(root) ? "on" : "off";
}

export function syncSurface(element: HTMLElement): void {
  const { width, height } = element.getBoundingClientRect();
  element.dataset.refraction = width * height <= REFRACTION_MAX_AREA ? "auto" : "off";
}
