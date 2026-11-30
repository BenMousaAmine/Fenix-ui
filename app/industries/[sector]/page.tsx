import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectorAi } from "@/components/showcase/sector-ai";
import { SectorCommerce } from "@/components/showcase/sector-commerce";
import { SectorFintech } from "@/components/showcase/sector-fintech";
import { SectorSaas } from "@/components/showcase/sector-saas";
import { SectorSocial } from "@/components/showcase/sector-social";
import { sectors, type SectorSlug } from "@/components/showcase/sectors-meta";
import { SiteHeader } from "@/components/showcase/site-header";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

type Params = { params: Promise<{ sector: string }> };

const views: Record<SectorSlug, ComponentType> = {
  "e-commerce": SectorCommerce,
  fintech: SectorFintech,
  ai: SectorAi,
  social: SectorSocial,
  saas: SectorSaas,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return sectors.map((sector) => ({ sector: sector.slug }));
}

function find(slug: string) {
  return sectors.find((sector) => sector.slug === slug);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { sector } = await params;
  return { title: `${find(sector)?.title ?? "Industry"} · Industries · Fenix UI` };
}

export default async function SectorPage({ params }: Params) {
  const { sector } = await params;
  const meta = find(sector);
  if (!meta) notFound();
  const View = views[meta.slug];
  return (
    <>
      <SiteHeader current="industries" sections={[]} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-16">
          <nav aria-label="Industries" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-8 [scrollbar-width:none]">
            <Link href="/industries" className="whitespace-nowrap rounded-full px-3 py-1 text-footnote text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              All industries
            </Link>
            {sectors.map((item) => (
              <Link key={item.slug} href={`/industries/${item.slug}`} aria-current={item.slug === meta.slug ? "page" : undefined} className="whitespace-nowrap rounded-full px-3 py-1 text-footnote text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground">
                {item.title}
              </Link>
            ))}
          </nav>
          <p className="font-mono text-caption uppercase tracking-widest text-primary">
            Industries · {meta.count} items
          </p>
          <h1 className="mt-4 text-display text-balance">{meta.title}</h1>
          <p className="mt-4 max-w-prose text-body-lg text-muted-foreground">{meta.description}</p>
        </div>
        <View />
      </main>
      <Toaster position="bottom-right" />
    </>
  );
}
