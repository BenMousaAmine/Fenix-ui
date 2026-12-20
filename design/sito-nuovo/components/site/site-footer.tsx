import { repository } from "@/lib/library";

const columns = [
  { title: "Start", links: [["Introduction", "#docs"], ["Installation", "#docs-installation"], ["With Claude Code", "#docs-claude-code"]] },
  { title: "Make it yours", links: [["Theming", "#docs-theming"], ["Liquid Glass", "#docs-liquid-glass"], ["Accessibility", "#docs-accessibility"]] },
  { title: "Library", links: [["Components", "#components"], ["Blocks", "#unchanged"], ["Templates", "#unchanged"], ["Effects", "#unchanged"]] },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="grid gap-10 px-[var(--fenix-gutter)] py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="text-body-lg font-bold tracking-tight">Fenix UI</p>
          <p className="mt-1 max-w-[36ch] text-body-sm text-muted-foreground">This site is built with the same pieces you install. Version 0.1.</p>
          <a href={repository} className="mt-2 inline-flex min-h-11 items-center text-body-sm font-medium underline underline-offset-4">
            Source on GitHub
          </a>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="text-body-sm font-semibold">{column.title}</p>
            <ul className="mt-1">
              {column.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="inline-flex min-h-9 items-center text-body-sm text-muted-foreground hover:text-foreground">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
