import type { Metadata } from "next";
import { CatalogHero, CatalogShell, CategoryGrid } from "@/components/showcase/catalog";
import { blockItems } from "@/components/showcase/catalog-meta";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";

export const metadata: Metadata = {
  title: "Blocks · Fenix UI",
  description: "161 React blocks for Tailwind CSS 4 and shadcn: landing pages, dashboards, checkout, banking, AI chat, social feeds and more.",
};

export default function BlocksPage() {
  const total = Object.values(blockItems).reduce((sum, names) => sum + names.length, 0);
  return (
    <>
      <SiteHeader current="blocks" sections={[]} />
      <main>
        <CatalogShell area="blocks" current="overview">
          <CatalogHero
            eyebrow={`Fenix UI · ${total} blocks`}
            title="Sections ready for any site or app."
            description="Every block takes its content from typed props and ships with sample copy. Pick a category, then copy the command above a block to install it with all its dependencies."
          />
          <CategoryGrid area="blocks" />
        </CatalogShell>
      </main>
      <SiteFooter />
    </>
  );
}
