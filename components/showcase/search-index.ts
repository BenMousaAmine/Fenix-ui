import { componentHref } from "@/components/docs/coverage";
import { blockCategories, componentCategories } from "@/components/showcase/catalog";
import { blockAnchors, blockItems, componentItems, effectLinks, pieceCategories, toolingLinks } from "@/components/showcase/catalog-meta";
import { docsPages } from "@/components/showcase/docs-pages";
import { screens } from "@/components/showcase/screens-meta";
import { templates } from "@/components/showcase/templates-meta";
import registry from "@/registry.json";

export type SearchEntry = { group: string; title: string; subtitle: string; href: string; keywords: ReadonlyArray<string> };

const pageLinks: Record<string, string> = {
  "article-page": "/pages/article",
  "help-center": "/pages/help",
  "integrations-directory": "/pages/integrations",
  "legal-page": "/pages/privacy",
  "coming-soon": "/pages/coming-soon",
};

export function buildSearchIndex(): ReadonlyArray<SearchEntry> {
  const entries: Array<SearchEntry> = [];
  const add = (group: string, title: string, subtitle: string, href: string, keywords: ReadonlyArray<string> = []) => entries.push({ group, title, subtitle, href, keywords });

  add("Pages", "Home", "What Fenix UI is and where to start", "/", ["landing"]);
  docsPages.forEach((page) => add("Pages", page.label, "Docs", page.href, ["docs", "guide"]));
  add("Pages", "Components", "Every component by category", "/components", ["ui"]);
  add("Pages", "Blocks", "Every block by category", "/blocks", ["sections"]);
  add("Pages", "Templates", "Sites, app screens and the dashboard", "/templates", ["examples"]);
  add("Pages", "Effects", "Motion, backgrounds, text and pointer effects", "/effects", ["animation"]);
  add("Pages", "Liquid Glass", "The material and the mode", "/liquid-glass", ["glass", "refraction"]);
  componentCategories.forEach((category) => add("Pages", category.title, "Component category", `/components/${category.slug}`, ["components"]));
  blockCategories.forEach((category) => add("Pages", `${category.title} blocks`, "Block category", `/blocks/${category.slug}`, ["blocks"]));
  add("Pages", "All tables", "Every table variant", "/components/tables", ["data table"]);
  add("Pages", "Configurator", "Configure a component and copy the code", "/components/configurator", ["playground"]);

  const componentCategory = new Map(componentCategories.flatMap((category) => componentItems[category.slug].map((name) => [name, category.slug] as const)));
  const blockCategory = new Map(Object.entries(blockItems).flatMap(([slug, names]) => names.map((name) => [name, slug] as const)));
  const categoryTitle = (slug: string) => blockCategories.find((category) => category.slug === slug)?.title ?? slug;

  for (const item of registry.items) {
    const keywords = [item.name, ...item.name.split("-")];
    if (item.type === "registry:ui") {
      const slug = componentCategory.get(item.name);
      if (slug) add("Components", item.title, item.description, componentHref(slug, item.name), keywords);
      continue;
    }
    if (item.type === "registry:block" && item.name.startsWith("template-")) continue;
    if (item.type === "registry:block") {
      const slug = blockCategory.get(item.name);
      if (!slug) continue;
      const href = pageLinks[item.name] ?? `/blocks/${slug}#${blockAnchors[item.name] ?? item.name}`;
      add("Blocks", item.title, `${categoryTitle(slug)} · ${item.description}`, href, keywords);
      continue;
    }
    if (effectLinks[item.name]) {
      add("Effects", item.title, item.description, effectLinks[item.name] ?? "/effects", keywords);
      continue;
    }
    if (pieceCategories[item.name]) {
      add("Pieces", item.title, `Used by ${categoryTitle(pieceCategories[item.name] ?? "")} blocks · ${item.description}`, `/blocks/${pieceCategories[item.name]}`, keywords);
      continue;
    }
    if (toolingLinks[item.name]) add("Setup", item.title, item.description, toolingLinks[item.name] ?? "/docs", keywords);
  }

  templates.forEach((template) => {
    add("Templates", template.title, `${template.kind} · ${template.pages.length} pages`, `/templates/${template.slug}`, [template.slug, "template", "site"]);
    template.pages
      .filter((page) => page.path !== "/")
      .forEach((page) => add("Templates", `${template.title} · ${page.title}`, `${template.kind} page`, `/templates/${template.slug}${page.path}`, [template.slug, page.title.toLowerCase()]));
  });
  screens.forEach((screen) => add("Templates", screen.title, `App screen · ${screen.description}`, `/templates/screens/${screen.slug}`, [screen.slug, "screen", "app"]));
  add("Templates", "Dashboard", "A complete dashboard with charts and transactions", "/templates/dashboard", ["dashboard", "app"]);

  return entries;
}
