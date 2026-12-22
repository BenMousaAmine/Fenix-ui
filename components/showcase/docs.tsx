import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { docsGroups, docsPages, type DocsPage } from "@/components/showcase/docs-pages";
import type { DocSectionInfo } from "@/components/showcase/docs-prose";
import registry from "@/registry.json";

const linkClass = "flex min-h-9 items-center rounded-lg px-3 text-body-sm text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-accent aria-[current=page]:font-semibold aria-[current=page]:text-foreground";

const libraryLinks = [
  { label: "Components", href: "/components" },
  { label: "Blocks", href: "/blocks" },
  { label: "Templates", href: "/templates" },
  { label: "Effects", href: "/effects" },
];

function libraryCounts() {
  const items = registry.items;
  return {
    components: items.filter((item) => item.type === "registry:ui").length,
    blocks: items.filter((item) => item.type === "registry:block" && !item.name.startsWith("template-")).length,
    effects: items.filter((item) => item.files.some((file) => file.path.includes("/effects/"))).length,
  };
}

function DocsNav({ current }: { current: DocsPage }) {
  return (
    <nav aria-label="Docs" className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] hidden max-h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] flex-col gap-6 self-start overflow-y-auto py-10 @4xl:flex">
      {docsGroups.map((group) => (
        <div key={group.title}>
          <p className="px-3 pb-1 text-body-sm font-semibold">{group.title}</p>
          {group.links.map((link) => (
            <Link key={link.key} href={link.href} aria-current={link.key === current ? "page" : undefined} className={linkClass}>
              {link.label}
            </Link>
          ))}
        </div>
      ))}
      <div>
        <p className="px-3 pb-1 text-body-sm font-semibold">Library</p>
        {libraryLinks.map((link) => (
          <Link key={link.href} href={link.href} className={linkClass}>
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

function DocsTabs({ current }: { current: DocsPage }) {
  return (
    <nav aria-label="Docs" className="-mx-[var(--fenix-gutter)] flex gap-1 overflow-x-auto border-b border-border px-[var(--fenix-gutter)] py-2 [scrollbar-width:none] @4xl:hidden">
      {docsPages.map((link) => (
        <Link key={link.key} href={link.href} aria-current={link.key === current ? "page" : undefined} className={`${linkClass} min-h-11 shrink-0 whitespace-nowrap`}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function OnThisPage({ sections }: { sections: ReadonlyArray<DocSectionInfo> }) {
  return (
    <nav aria-label="On this page" className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] hidden self-start py-11 @6xl:block">
      <p className="pb-1 text-body-sm font-semibold">On this page</p>
      {sections.map((section) => (
        <a key={section.id} href={`#${section.id}`} className="flex min-h-8 items-center rounded-md py-1 text-body-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
          {section.title}
        </a>
      ))}
    </nav>
  );
}

function NextPages({ current }: { current: DocsPage }) {
  const index = docsPages.findIndex((page) => page.key === current);
  const previous = docsPages[index - 1];
  const next = docsPages[index + 1];
  return (
    <nav aria-label="Previous and next" className="mt-16 flex justify-between gap-4 border-t border-border pt-5">
      {previous ? (
        <Link href={previous.href} className="flex min-h-11 items-center gap-1.5 text-body font-medium hover:underline">
          <ChevronLeft className="size-4" aria-hidden="true" />
          {previous.label}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} className="flex min-h-11 items-center gap-1.5 text-body font-medium hover:underline">
          {next.label}
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}

function DocsShell({ current, sections, children }: { current: DocsPage; sections: ReadonlyArray<DocSectionInfo>; children: ReactNode }) {
  return (
    <div className="@container bg-background px-[var(--fenix-gutter)]">
      <DocsTabs current={current} />
      <div className="grid gap-12 @4xl:grid-cols-[12rem_minmax(0,1fr)] @6xl:grid-cols-[12rem_minmax(0,1fr)_11rem]">
        <DocsNav current={current} />
        <article className="min-w-0 max-w-3xl pb-24 pt-10">
          {children}
          <NextPages current={current} />
        </article>
        <OnThisPage sections={sections} />
      </div>
    </div>
  );
}

export { DocsShell, libraryCounts };
