import type { MetadataRoute } from "next";
import { componentHref } from "@/components/docs/coverage";
import { blockCategories, componentCategories } from "@/components/showcase/catalog";
import { componentItems } from "@/components/showcase/catalog-meta";
import { docsPages } from "@/components/showcase/docs-pages";
import { screens } from "@/components/showcase/screens-meta";
import { site } from "@/components/showcase/site-links";
import { templates } from "@/components/showcase/templates-meta";

const paths = [
  "/",
  ...docsPages.map((page) => page.href),
  "/components",
  "/components/configurator",
  "/components/tables",
  ...componentCategories.flatMap((category) => [`/components/${category.slug}`, ...componentItems[category.slug].map((name) => componentHref(category.slug, name))]),
  "/blocks",
  ...blockCategories.map((category) => `/blocks/${category.slug}`),
  "/effects",
  "/liquid-glass",
  "/templates",
  "/templates/dashboard",
  ...templates.map((template) => `/templates/${template.slug}`),
  ...screens.map((screen) => `/templates/screens/${screen.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${site}${path}` }));
}
