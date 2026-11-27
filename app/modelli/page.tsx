import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CopyCommand } from "@/components/showcase/copy-command";
import { SiteHeader } from "@/components/showcase/site-header";
import { templates } from "@/components/showcase/templates-meta";

export const metadata: Metadata = {
  title: "Modelli · Fenix UI",
};

export default function TemplatesPage() {
  const pages = templates.reduce((sum, template) => sum + template.pages.length, 0);
  return (
    <>
      <SiteHeader current="modelli" sections={[]} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">
            Fenix UI · ondata 5c · {templates.length} modelli, {pages} pagine
          </p>
          <h1 className="mt-4 max-w-[20ch] text-display text-balance">Siti e app completi, pronti da installare.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">Ogni modello è fatto con i blocchi di Fenix UI, ha la sua struttura e le pagine collegate tra loro. Un comando lo copia nella cartella app del tuo progetto.</p>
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
                <Link href={`/modelli/${template.slug}`} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-footnote font-medium text-primary-foreground transition-opacity hover:opacity-90">
                  Apri
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <p className="text-body-sm text-muted-foreground">{template.description}</p>
              <ul className="flex flex-wrap gap-1.5" aria-label={`Pagine di ${template.title}`}>
                {template.pages.map((page) => (
                  <li key={page.path}>
                    <Link href={`/modelli/${template.slug}${page.path === "/" ? "" : page.path}`} className="inline-flex rounded-full border border-border px-2.5 py-1 text-caption transition-colors hover:bg-accent">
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
