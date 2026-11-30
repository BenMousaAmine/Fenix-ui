import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CopyCommand } from "@/components/showcase/copy-command";
import { SiteHeader } from "@/components/showcase/site-header";
import { templates } from "@/components/showcase/templates-meta";

export const metadata: Metadata = {
  title: "Templates · Fenix UI",
};

export default function TemplatesPage() {
  const pages = templates.reduce((sum, template) => sum + template.pages.length, 0);
  return (
    <>
      <SiteHeader current="templates" sections={[]} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">
            Fenix UI · {templates.length} templates, {pages} pages
          </p>
          <h1 className="mt-4 max-w-[20ch] text-display text-balance">Complete sites and apps, ready to install.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">Every template is built from Fenix UI blocks, with its own layout and linked pages. One command copies it into your project's app folder.</p>
        </div>
        <ul className="mx-auto grid max-w-content gap-4 px-[var(--fenix-gutter)] pb-24 md:grid-cols-2">
          {templates.map((template) => (
            <li key={template.slug} className="relative isolate flex flex-col gap-4 overflow-hidden rounded-3xl border border-border bg-card p-6">
              <span aria-hidden="true" className="absolute -right-16 -top-16 -z-10 size-48 rounded-full opacity-40 blur-3xl" style={{ background: `oklch(0.7 0.16 ${template.hue})` }} />
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-caption font-medium uppercase tracking-wider text-muted-foreground">{template.kind}</span>
                  <h2 className="text-title">{template.title}</h2>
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
              <CopyCommand command={`npx shadcn add @fenix-ui/template-${template.slug}`} />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
