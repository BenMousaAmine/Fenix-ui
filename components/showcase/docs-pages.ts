type DocsPage = "introduction" | "installation" | "claude-code" | "theming" | "liquid-glass" | "accessibility" | "foundations";

type DocsLink = { key: DocsPage; label: string; href: string };

const docsGroups: ReadonlyArray<{ title: string; links: ReadonlyArray<DocsLink> }> = [
  {
    title: "Start",
    links: [
      { key: "introduction", label: "Introduction", href: "/docs" },
      { key: "installation", label: "Installation", href: "/docs/installation" },
      { key: "claude-code", label: "With Claude Code", href: "/docs/claude-code" },
    ],
  },
  {
    title: "Make it yours",
    links: [
      { key: "theming", label: "Theming", href: "/docs/theming" },
      { key: "liquid-glass", label: "Liquid Glass", href: "/docs/liquid-glass" },
      { key: "accessibility", label: "Accessibility", href: "/docs/accessibility" },
      { key: "foundations", label: "Foundations", href: "/docs/foundations" },
    ],
  },
];

const docsPages: ReadonlyArray<DocsLink> = docsGroups.flatMap((group) => group.links);

export { docsGroups, docsPages };
export type { DocsPage };
