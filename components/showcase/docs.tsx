import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Info, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import registry from "@/registry.json";

export type DocsPage = "introduction" | "installation" | "theming" | "liquid-glass" | "accessibility" | "foundations";

const groups: ReadonlyArray<{ title: string; links: ReadonlyArray<{ key: DocsPage | null; label: string; href: string }> }> = [
  {
    title: "Getting started",
    links: [
      { key: "introduction", label: "Introduction", href: "/docs" },
      { key: "installation", label: "Installation", href: "/docs/installation" },
    ],
  },
  {
    title: "Customize",
    links: [
      { key: "theming", label: "Theming", href: "/docs/theming" },
      { key: "liquid-glass", label: "Liquid Glass", href: "/docs/liquid-glass" },
    ],
  },
  {
    title: "Foundations",
    links: [
      { key: "foundations", label: "All foundations", href: "/docs/foundations" },
      { key: null, label: "Colors", href: "/docs/foundations#colors" },
      { key: null, label: "Typography", href: "/docs/foundations#typography" },
      { key: null, label: "Materials", href: "/docs/foundations#materials" },
      { key: null, label: "Springs", href: "/docs/foundations#springs" },
    ],
  },
  {
    title: "Guides",
    links: [{ key: "accessibility", label: "Accessibility", href: "/docs/accessibility" }],
  },
  {
    title: "Library",
    links: [
      { key: null, label: "Components", href: "/components" },
      { key: null, label: "Blocks", href: "/blocks" },
      { key: null, label: "Templates", href: "/templates" },
      { key: null, label: "Effects", href: "/effects" },
    ],
  },
];

export const docsPages = groups.flatMap((group) => group.links).filter((link): link is { key: DocsPage; label: string; href: string } => link.key !== null);

export function libraryCounts() {
  const items = registry.items;
  return {
    components: items.filter((item) => item.type === "registry:ui").length,
    blocks: items.filter((item) => item.type === "registry:block" && !item.name.startsWith("template-")).length,
    effects: items.filter((item) => item.files.some((file) => file.path.includes("/effects/"))).length,
  };
}

export function DocsShell({ current, children }: { current: DocsPage; children: ReactNode }) {
  const index = docsPages.findIndex((page) => page.key === current);
  const previous = index > 0 ? docsPages[index - 1] : undefined;
  const next = index >= 0 ? docsPages[index + 1] : undefined;
  return (
    <div className="mx-auto grid max-w-content gap-10 px-[var(--fenix-gutter)] pb-24 pt-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:pt-14">
      <aside className="hidden lg:block">
        <nav aria-label="Docs" className="sticky top-24 flex flex-col gap-6 [:root[data-liquid-glass]_&]:rounded-[1.75rem] [:root[data-liquid-glass]_&]:bg-background [:root[data-liquid-glass]_&]:p-3 [:root[data-liquid-glass]_&]:py-4 [:root[data-liquid-glass]_&]:shadow-sm">
          {groups.map((group) => (
            <div key={group.title} className="flex flex-col gap-1">
              <p className="px-3 text-caption font-semibold uppercase tracking-wider text-muted-foreground">{group.title}</p>
              {group.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={link.key === current ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-body-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-foreground",
                    link.key === null && link.href.includes("#") && "pl-6 text-footnote",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 [:root[data-liquid-glass]_&]:rounded-[2rem] [:root[data-liquid-glass]_&]:bg-background [:root[data-liquid-glass]_&]:p-5 [:root[data-liquid-glass]_&]:shadow-sm sm:[:root[data-liquid-glass]_&]:p-10">
        <nav aria-label="Docs" className="-mx-[var(--fenix-gutter)] mb-8 flex gap-1 overflow-x-auto px-[var(--fenix-gutter)] [scrollbar-width:none] lg:hidden">
          {docsPages.map((page) => (
            <Link key={page.href} href={page.href} aria-current={page.key === current ? "page" : undefined} className="whitespace-nowrap rounded-full border border-border px-3 py-1 text-footnote text-muted-foreground aria-[current=page]:border-transparent aria-[current=page]:bg-foreground aria-[current=page]:text-background">
              {page.label}
            </Link>
          ))}
        </nav>
        <article className="max-w-3xl">{children}</article>
        <nav aria-label="Next and previous" className="mt-16 grid max-w-3xl gap-3 border-t border-border pt-8 sm:grid-cols-2">
          {previous ? (
            <Link href={previous.href} className="flex flex-col gap-0.5 rounded-2xl border border-border p-4 transition-colors hover:bg-accent">
              <span className="text-caption text-muted-foreground">Previous</span>
              <span className="text-body-sm font-medium">{previous.label}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={next.href} className="flex flex-col gap-0.5 rounded-2xl border border-border p-4 text-right transition-colors hover:bg-accent">
              <span className="text-caption text-muted-foreground">Next</span>
              <span className="text-body-sm font-medium">{next.label}</span>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}

export function DocHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: ReactNode }) {
  return (
    <header className="flex flex-col gap-3 pb-4">
      <p className="font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>
      <h1 className="text-title-lg text-balance sm:text-display">{title}</h1>
      <p className="text-body-lg text-muted-foreground">{lead}</p>
    </header>
  );
}

export function DocSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-28 flex-col gap-4 pt-12">
      <h2 className="text-title">
        <a href={`#${id}`} className="outline-none hover:underline focus-visible:underline">
          {title}
        </a>
      </h2>
      <div className="flex flex-col gap-4 text-body text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground">{children}</div>
    </section>
  );
}

export function Code({ children, label }: { children: string; label?: string }) {
  return (
    <figure className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-fenix-gray-12 text-fenix-gray-1 dark:bg-black dark:text-fenix-gray-12">
      {label && <figcaption className="border-b border-white/10 px-4 py-2 font-mono text-caption text-white/60">{label}</figcaption>}
      <pre className="overflow-x-auto p-4 font-mono text-caption leading-relaxed">
        <code>{children}</code>
      </pre>
    </figure>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-foreground">{children}</code>;
}

export function Callout({ tone = "info", title, children }: { tone?: "info" | "warning"; title: string; children: ReactNode }) {
  const Icon = tone === "warning" ? TriangleAlert : Info;
  return (
    <div role="note" className={cn("flex gap-3 rounded-2xl p-4 text-body-sm", tone === "warning" ? "bg-warning-soft text-warning-text" : "bg-info-soft text-info-text")}>
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div className="flex flex-col gap-1">
        <p className="font-semibold">{title}</p>
        <div className="[&_code]:bg-black/5 dark:[&_code]:bg-white/10">{children}</div>
      </div>
    </div>
  );
}

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="flex flex-col gap-6 [counter-reset:step] [&>li]:relative [&>li]:pl-10 [&>li]:[counter-increment:step] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-0 [&>li]:before:flex [&>li]:before:size-7 [&>li]:before:items-center [&>li]:before:justify-center [&>li]:before:rounded-full [&>li]:before:bg-primary [&>li]:before:text-caption [&>li]:before:font-semibold [&>li]:before:text-primary-foreground [&>li]:before:content-[counter(step)]">{children}</ol>;
}

export function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className="flex flex-col gap-3">
      <h3 className="pt-0.5 text-body font-semibold text-foreground">{title}</h3>
      {children}
    </li>
  );
}

export function NextLinks({ links }: { links: ReadonlyArray<{ href: string; title: string; text: string }> }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className="group flex h-full flex-col gap-1 rounded-2xl border border-border p-4 transition-colors hover:bg-accent">
            <span className="flex items-center justify-between gap-2 text-body-sm font-medium text-foreground">
              {link.title}
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="text-footnote text-muted-foreground">{link.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
