import Link from "next/link";
import { ThemeCustomizer } from "@/registry/fenix-ui/components/theme-customizer";
import { ThemeToggle, TransparencyToggle } from "@/registry/fenix-ui/components/theme-toggle";

type SiteHeaderProps = {
  current: "foundations" | "components" | "effects" | "liquid-glass" | "blocks" | "screens" | "industries" | "templates" | "dashboard";
  sections: ReadonlyArray<{ id: string; label: string }>;
};

const pages = [
  { key: "foundations", href: "/", label: "Foundations" },
  { key: "components", href: "/components", label: "Components" },
  { key: "effects", href: "/effects", label: "Effects" },
  { key: "liquid-glass", href: "/liquid-glass", label: "Liquid Glass" },
  { key: "blocks", href: "/blocks", label: "Blocks" },
  { key: "screens", href: "/screens", label: "Screens" },
  { key: "industries", href: "/industries", label: "Industries" },
  { key: "templates", href: "/templates", label: "Templates" },
  { key: "dashboard", href: "/dashboard", label: "Dashboard" },
] as const;

export function SiteHeader({ current, sections }: SiteHeaderProps) {
  return (
    <header
      data-material="frosted-regular"
      className="sticky top-0 z-[var(--fenix-z-sticky)] rounded-none border-x-0 border-t-0 shadow-none"
    >
      <div className="mx-auto flex max-w-content items-center gap-4 px-[var(--fenix-gutter)] py-3">
        <span className="whitespace-nowrap font-semibold tracking-tight">
          Fenix <span className="text-primary">UI</span>
        </span>
        <nav aria-label="Pages" className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none] lg:shrink-0">
          {pages.map((page) => (
            <Link
              key={page.key}
              href={page.href}
              aria-current={current === page.key ? "page" : undefined}
              className="whitespace-nowrap rounded-full px-2.5 py-1 text-footnote text-muted-foreground transition-colors duration-150 hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground"
            >
              {page.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Sections" className="hidden min-w-0 gap-1 overflow-x-auto lg:flex">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="whitespace-nowrap rounded-full px-3 py-1 text-footnote text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground"
            >
              {section.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <ThemeCustomizer />
          <TransparencyToggle className="hidden 2xl:inline-flex" />
          <ThemeToggle className="hidden sm:inline-flex" />
        </div>
      </div>
    </header>
  );
}
