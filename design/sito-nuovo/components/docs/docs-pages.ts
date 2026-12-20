import type { Route } from "@/lib/routes";

type DocsPage = { route: Route; title: string; group: "Start" | "Make it yours" };

const docsPages: ReadonlyArray<DocsPage> = [
  { route: "docs", title: "Introduction", group: "Start" },
  { route: "docs-installation", title: "Installation", group: "Start" },
  { route: "docs-claude-code", title: "With Claude Code", group: "Start" },
  { route: "docs-theming", title: "Theming", group: "Make it yours" },
  { route: "docs-liquid-glass", title: "Liquid Glass", group: "Make it yours" },
  { route: "docs-accessibility", title: "Accessibility", group: "Make it yours" },
];

export { docsPages };
export type { DocsPage };
