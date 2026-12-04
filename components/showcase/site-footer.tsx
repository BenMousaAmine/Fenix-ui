import Link from "next/link";
import { templates } from "@/components/showcase/templates-meta";

const footerColumns = [
  {
    title: "Docs",
    links: [
      { label: "Introduction", href: "/docs" },
      { label: "Installation", href: "/docs/installation" },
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
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-content gap-10 px-[var(--fenix-gutter)] py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <span className="text-body font-semibold">
            Fenix <span className="text-primary">UI</span>
          </span>
          <p className="max-w-[32ch] text-footnote text-muted-foreground">One library for your whole interface, with AI or without. Version 0.1.</p>
        </div>
        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex flex-col gap-2">
            <p className="text-caption font-semibold uppercase tracking-wider text-muted-foreground">{column.title}</p>
            {column.links.map((link) => (
              <Link key={link.href} href={link.href} className="text-footnote text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
    </footer>
  );
}
