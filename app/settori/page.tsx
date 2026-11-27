import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { sectors } from "@/components/showcase/sectors-meta";
import { SiteHeader } from "@/components/showcase/site-header";

export const metadata: Metadata = {
  title: "Settori · Fenix UI",
};

export default function SectorsPage() {
  const total = sectors.reduce((sum, sector) => sum + sector.count, 0);
  return (
    <>
      <SiteHeader current="settori" sections={[]} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · ondata 5 · {total} blocchi per settore</p>
          <h1 className="mt-4 max-w-[20ch] text-display text-balance">Blocchi pensati per un settore preciso.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">Ogni settore ha i suoi dati demo, i suoi pezzi condivisi e i flussi completi. Tutto riceve i contenuti da props tipizzate.</p>
        </div>
        <ul className="mx-auto grid max-w-content gap-4 px-[var(--fenix-gutter)] pb-24 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector) => (
            <li key={sector.slug}>
              <Link href={`/settori/${sector.slug}`} className="group/sector relative flex h-full flex-col gap-3 overflow-hidden rounded-3xl border border-border bg-card p-6 outline-none transition-colors hover:border-fenix-gray-8 focus-visible:ring-3 focus-visible:ring-ring/50">
                <span aria-hidden="true" className="absolute -right-12 -top-12 size-40 rounded-full opacity-40 blur-2xl transition-opacity group-hover/sector:opacity-70" style={{ background: `oklch(0.7 0.16 ${sector.hue})` }} />
                <span className="relative flex items-center justify-between">
                  <span className="text-caption font-medium uppercase tracking-wider text-muted-foreground">{sector.eyebrow}</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover/sector:-translate-y-0.5 group-hover/sector:translate-x-0.5" aria-hidden="true" />
                </span>
                <span className="relative text-title">{sector.title}</span>
                <span className="relative text-body-sm text-muted-foreground">{sector.description}</span>
                <span className="relative mt-auto font-mono text-caption text-primary">{sector.count} elementi</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
