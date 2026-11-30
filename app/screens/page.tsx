import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/showcase/site-header";
import { screens, sharedBlocks } from "@/components/showcase/screens-meta";

export const metadata: Metadata = {
  title: "Screens · Fenix UI",
};

const groups = ["Main screens", "Settings", "Authentication", "Work", "System states"] as const;

const ids: Record<(typeof groups)[number], string> = {
  "Main screens": "main",
  Settings: "settings",
  Authentication: "authentication",
  Work: "work",
  "System states": "system",
};

const sections = groups.map((group) => ({ id: ids[group], label: group === "Main screens" ? "Main" : group }));

export default function ScreensPage() {
  return (
    <>
      <SiteHeader current="screens" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · software screens</p>
          <h1 className="mt-4 max-w-[20ch] text-display text-balance">Screens ready for apps and dashboards.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Every screen is a real page inside the app shell with a sidebar, ⌘K search and notifications. Open it, use it, then install the blocks you need.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="text-footnote text-muted-foreground">Shared pieces:</span>
            {sharedBlocks.map((block) => (
              <code key={block} className="rounded-md bg-muted px-2 py-1 font-mono text-caption text-muted-foreground">
                @fenix-ui/{block}
              </code>
            ))}
          </div>
        </div>
        {groups.map((group) => (
          <section key={group} id={ids[group]} className="scroll-mt-16 border-t border-border py-14">
            <div className="mx-auto max-w-content px-[var(--fenix-gutter)]">
              <h2 className="text-title-lg">{group}</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {screens
                  .filter((screen) => screen.group === group)
                  .map((screen) => (
                    <li key={screen.slug}>
                      <Link href={`/screens/${screen.slug}`} className="group/screen flex h-full flex-col gap-2 rounded-3xl border border-border bg-card p-6 transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-0.5 hover:shadow-md">
                        <span className="flex items-center justify-between gap-3">
                          <span className="text-title-sm">{screen.title}</span>
                          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover/screen:-translate-y-0.5 group-hover/screen:translate-x-0.5" />
                        </span>
                        <span className="text-body-sm text-muted-foreground">{screen.description}</span>
                        <span className="mt-auto flex flex-wrap gap-1.5 pt-3">
                          {screen.blocks.map((block) => (
                            <code key={block} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-caption text-muted-foreground">
                              {block}
                            </code>
                          ))}
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
