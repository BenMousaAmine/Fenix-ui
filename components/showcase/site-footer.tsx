import Link from "next/link";
import { linkedin, repository } from "@/components/showcase/site-links";
import { templates } from "@/components/showcase/templates-meta";
import { TransparencyToggle } from "@/registry/fenix-ui/components/theme-toggle";

const footerColumns = [
  {
    title: "Docs",
    links: [
      { label: "Introduction", href: "/docs" },
      { label: "Installation", href: "/docs/installation" },
      { label: "With Claude Code", href: "/docs/claude-code" },
      { label: "Theming", href: "/docs/theming" },
      { label: "Liquid Glass", href: "/docs/liquid-glass" },
      { label: "Accessibility", href: "/docs/accessibility" },
      { label: "Foundations", href: "/docs/foundations" },
    ],
  },
  {
    title: "Library",
    links: [
      { label: "Components", href: "/components" },
      { label: "Tables", href: "/components/tables" },
      { label: "Blocks", href: "/blocks" },
      { label: "Glass blocks", href: "/blocks/glass" },
      { label: "Effects", href: "/effects" },
      { label: "Liquid Glass", href: "/liquid-glass" },
    ],
  },
  {
    title: "Templates",
    links: [...templates.map((template) => ({ label: template.title, href: `/templates/${template.slug}` })), { label: "App screens", href: "/templates#screens" }],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="grid gap-10 px-[var(--fenix-gutter)] py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="flex flex-col items-start">
          <p className="text-body-lg font-bold tracking-tight">Fenix UI</p>
          <p className="mt-1 max-w-[36ch] text-body-sm text-muted-foreground">This site is built with the same pieces you install. Version 1.0, free under the MIT license.</p>
          <a href={repository} className="mt-2 inline-flex min-h-11 items-center text-body-sm font-medium underline underline-offset-4">
            Source on GitHub
          </a>
          <a href={linkedin} className="inline-flex min-h-11 items-center text-body-sm font-medium underline underline-offset-4">
            Made by Amine Ben Moussa
          </a>
          <TransparencyToggle className="mt-2 min-h-9" />
        </div>
        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="text-body-sm font-semibold">{column.title}</p>
            <ul className="mt-1">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-9 items-center text-body-sm text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
