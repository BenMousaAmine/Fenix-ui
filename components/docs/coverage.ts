import type { ComponentCategory } from "@/components/showcase/catalog-meta";

export const documentedCategories: ReadonlyArray<ComponentCategory> = ["actions", "forms", "overlays", "navigation", "data", "feedback", "content", "media"];

export function componentHref(category: ComponentCategory, name: string): string {
  return documentedCategories.includes(category) ? `/components/${category}/${name}` : `/components/${category}`;
}
