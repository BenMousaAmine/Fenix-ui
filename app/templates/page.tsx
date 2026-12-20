import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CopyCommand } from "@/components/showcase/copy-command";
import { screens, sharedBlocks } from "@/components/showcase/screens-meta";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { templates } from "@/components/showcase/templates-meta";

export const metadata: Metadata = {
  title: "Templates · Fenix UI",
  description: "Six complete React apps to start from: bank, store, AI assistant, SaaS site, SaaS app and social feed. Open them full screen and copy the command.",
};

const screenGroups = ["Main screens", "Settings", "Authentication", "Work", "System states"] as const;

const sections = [
  { id: "sites", label: "Sites" },
  { id: "screens", label: "App screens" },
  { id: "dashboard", label: "Dashboard" },
] as const;

const cardClass = "group/card flex h-full flex-col gap-2 rounded-3xl border border-border bg-card p-6 transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-0.5 hover:shadow-md";

function GroupHeader({ id, eyebrow, title, description }: { id: string; eyebrow: string; title: string; description: string }) {
  return (
    <div id={id} className="scroll-mt-28">
      <p className="text-body-sm text-muted-foreground">{eyebrow}</p>
      <h2 className="mt-2 text-title-lg">{title}</h2>
      <p className="mt-2 max-w-prose text-body text-muted-foreground">{description}</p>
    </div>
  );
}

export default function TemplatesPage() {
  const pages = templates.reduce((sum, template) => sum + template.pages.length, 0);
  return (
    <>
      <SiteHeader current="templates" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <p className="text-body-sm text-muted-foreground">
            Fenix UI · {templates.length} sites, {screens.length} app screens, 1 dashboard
          </p>
          <h1 className="mt-4 max-w-[20ch] text-display text-balance">Complete sites and apps, ready to open.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Everything here opens full screen with the same toolbar: switch template or page from the menus, preview it on a tablet or a phone, change theme and Liquid Glass, and copy the install command.
          </p>
        </div>

        <section className="border-t border-border py-16">
          <div className="mx-auto max-w-content px-[var(--fenix-gutter)]">
            <GroupHeader id="sites" eyebrow={`Sites · ${pages} pages`} title="Multi-page sites" description="Each site is built from Fenix UI blocks, with its own layout and linked pages. One command copies it into your app folder." />
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {templates.map((template) => (
                <li key={template.slug} className="relative isolate flex flex-col gap-4 overflow-hidden rounded-3xl border border-border bg-card p-6">
                  <span aria-hidden="true" className="absolute -right-16 -top-16 -z-10 size-48 rounded-full opacity-40 blur-3xl" style={{ background: `oklch(0.7 0.16 ${template.hue})` }} />
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-footnote text-muted-foreground">{template.kind}</span>
                      <h3 className="text-title">{template.title}</h3>
                    </div>
                    <Link href={`/templates/${template.slug}`} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-footnote font-medium text-primary-foreground transition-opacity hover:opacity-90">
                      Open
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <p className="text-body-sm text-muted-foreground">{template.description}</p>
                  <ul className="flex flex-wrap gap-1.5" aria-label={`${template.title} pages`}>
                    {template.pages.map((page) => (
                      <li key={page.path}>
                        <Link href={`/templates/${template.slug}${page.path === "/" ? "" : page.path}`} className="inline-flex rounded-full border border-border px-2.5 py-1 text-caption transition-colors hover:bg-accent">
                          {page.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <CopyCommand command={`npx shadcn@latest add @fenix-ui/template-${template.slug}`} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-border py-16">
          <div className="mx-auto max-w-content px-[var(--fenix-gutter)]">
            <GroupHeader id="screens" eyebrow={`App screens · ${screens.length} screens`} title="Screens for apps and dashboards" description="Every screen is a real page inside the app shell, with a sidebar, ⌘K search and notifications. Open it, use it, then install the blocks you need." />
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-footnote text-muted-foreground">Shared pieces:</span>
              {sharedBlocks.map((block) => (
                <code key={block} className="rounded-md bg-muted px-2 py-1 font-mono text-caption text-muted-foreground">
                  @fenix-ui/{block}
                </code>
              ))}
            </div>
            {screenGroups.map((group) => (
              <div key={group} className="mt-10">
                <h3 className="text-title-sm">{group}</h3>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {screens
                    .filter((screen) => screen.group === group)
                    .map((screen) => (
                      <li key={screen.slug}>
                        <Link href={`/templates/screens/${screen.slug}`} className={cardClass}>
                          <span className="flex items-center justify-between gap-3">
                            <span className="text-title-sm">{screen.title}</span>
                            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5" />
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
            ))}
          </div>
        </section>

        <section className="border-t border-border py-16 pb-24">
          <div className="mx-auto max-w-content px-[var(--fenix-gutter)]">
            <GroupHeader id="dashboard" eyebrow="Dashboard" title="A complete dashboard" description="Charts, KPIs, a transactions table with filters, ⌘K search and a collapsible sidebar, all wired together." />
            <Link href="/templates/dashboard" className={`${cardClass} mt-10 max-w-xl`}>
              <span className="flex items-center justify-between gap-3">
                <span className="text-title-sm">Dashboard</span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5" />
              </span>
              <span className="text-body-sm text-muted-foreground">Revenue, customers by plan and channel, recent transactions and a project sidebar.</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
