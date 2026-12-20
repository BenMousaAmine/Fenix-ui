"use client";

import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { DocSectionInfo } from "@/components/docs/prose";
import { docsPages } from "@/components/docs/docs-pages";
import type { Route } from "@/lib/routes";

const groups = ["Start", "Make it yours"] as const;

const linkClass = "flex min-h-9 items-center rounded-lg px-3 text-body-sm text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-accent aria-[current=page]:font-semibold aria-[current=page]:text-foreground";

function DocsNav({ route }: { route: Route }) {
  return (
    <nav aria-label="Docs" className="sticky top-14 hidden max-h-[calc(100dvh-3.5rem)] flex-col gap-6 overflow-y-auto py-10 @4xl:flex">
      {groups.map((group) => (
        <div key={group}>
          <p className="px-3 pb-1 text-body-sm font-semibold">{group}</p>
          {docsPages
            .filter((page) => page.group === group)
            .map((page) => (
              <a key={page.route} href={`#${page.route}`} aria-current={page.route === route ? "page" : undefined} className={linkClass}>
                {page.title}
              </a>
            ))}
        </div>
      ))}
      <div>
        <p className="px-3 pb-1 text-body-sm font-semibold">Library</p>
        <a href="#components" aria-current={route === "components" ? "page" : undefined} className={linkClass}>
          All components
        </a>
        <a href="#button" aria-current={route === "button" ? "page" : undefined} className={linkClass}>
          Button
        </a>
      </div>
    </nav>
  );
}

function DocsTabs({ route }: { route: Route }) {
  return (
    <nav aria-label="Docs" className="-mx-[var(--fenix-gutter)] flex gap-1 overflow-x-auto border-b border-border px-[var(--fenix-gutter)] py-2 [scrollbar-width:none] @4xl:hidden">
      {docsPages.map((page) => (
        <a key={page.route} href={`#${page.route}`} aria-current={page.route === route ? "page" : undefined} className={`${linkClass} min-h-11 shrink-0 whitespace-nowrap`}>
          {page.title}
        </a>
      ))}
    </nav>
  );
}

function OnThisPage({ sections }: { sections: ReadonlyArray<DocSectionInfo> }) {
  function show(id: string) {
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }
  return (
    <nav aria-label="On this page" className="sticky top-14 hidden self-start py-11 @6xl:block">
      <p className="pb-1 text-body-sm font-semibold">On this page</p>
      {sections.map((section) => (
        <button key={section.id} type="button" onClick={() => show(section.id)} className="flex min-h-8 items-center rounded-md text-left text-body-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
          {section.title}
        </button>
      ))}
    </nav>
  );
}

function NextPages({ route }: { route: Route }) {
  const index = docsPages.findIndex((page) => page.route === route);
  if (index < 0) return null;
  const previous = docsPages[index - 1];
  const next = docsPages[index + 1];
  return (
    <nav aria-label="Previous and next" className="mt-16 flex justify-between gap-4 border-t border-border pt-5">
      {previous ? (
        <a href={`#${previous.route}`} className="flex min-h-11 items-center gap-1.5 text-body font-medium hover:underline">
          <ChevronLeft className="size-4" aria-hidden="true" />
          {previous.title}
        </a>
      ) : (
        <span />
      )}
      {next && (
        <a href={`#${next.route}`} className="flex min-h-11 items-center gap-1.5 text-body font-medium hover:underline">
          {next.title}
          <ChevronRight className="size-4" aria-hidden="true" />
        </a>
      )}
    </nav>
  );
}

export function DocsShell({ route, sections, children }: { route: Route; sections: ReadonlyArray<DocSectionInfo>; children: ReactNode }) {
  return (
    <div className="bg-background px-[var(--fenix-gutter)]">
      <DocsTabs route={route} />
      <div className="grid gap-12 @4xl:grid-cols-[12rem_minmax(0,1fr)] @6xl:grid-cols-[12rem_minmax(0,1fr)_11rem]">
        <DocsNav route={route} />
        <article className="min-w-0 max-w-3xl pb-24 pt-10">
          {children}
          <NextPages route={route} />
        </article>
        <OnThisPage sections={sections} />
      </div>
    </div>
  );
}
