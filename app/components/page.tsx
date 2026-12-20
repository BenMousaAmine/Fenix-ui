import type { Metadata } from "next";
import Link from "next/link";
import { SlidersHorizontal, Table2 } from "lucide-react";
import { CatalogHero, CatalogShell, CategoryGrid } from "@/components/showcase/catalog";
import { componentItems } from "@/components/showcase/catalog-meta";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

export const metadata: Metadata = {
  title: "Components · Fenix UI",
  description: "62 React components for Tailwind CSS 4, built on Base UI and installed with shadcn. Live examples, variants and props for each one.",
};

export default function ComponentsPage() {
  const total = Object.values(componentItems).reduce((sum, names) => sum + names.length, 0);
  return (
    <>
      <SiteHeader current="components" sections={[]} />
      <main>
        <CatalogShell area="components" current="overview">
          <CatalogHero eyebrow={`Fenix UI · ${total} components · every variant`} title="The base components." description="Built on Base UI, with Fenix materials and springs. Pick a category to see every component and its variants. Each one installs with npx shadcn@latest add @fenix-ui/name.">
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/components/configurator" className={buttonVariants({ size: "lg" })}>
                <SlidersHorizontal />
                Open the configurator
              </Link>
              <Link href="/components/tables" className={buttonVariants({ size: "lg", variant: "outline" })}>
                <Table2 />
                All tables
              </Link>
            </div>
          </CatalogHero>
          <CategoryGrid area="components" />
        </CatalogShell>
      </main>
      <SiteFooter />
    </>
  );
}
