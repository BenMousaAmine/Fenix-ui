import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { BlocksClosing } from "@/components/showcase/blocks-closing";
import { BlocksInteractive } from "@/components/showcase/blocks-extra";
import { BlocksOpening } from "@/components/showcase/blocks-opening";
import { BlocksStory } from "@/components/showcase/blocks-story";
import { blockCategories, BlockList, CatalogGroup, CatalogHero, CatalogShell, itemInfo } from "@/components/showcase/catalog";
import { blockItems, type BlockCategory } from "@/components/showcase/catalog-meta";
import { GlassBlocks } from "@/components/showcase/glass-blocks";
import { GlassDesktop } from "@/components/showcase/glass-desktop";
import { screens, sharedBlocks } from "@/components/showcase/screens-meta";
import { SectorAi } from "@/components/showcase/sector-ai";
import { SectorCommerce } from "@/components/showcase/sector-commerce";
import { SectorFintech } from "@/components/showcase/sector-fintech";
import { SectorSaas } from "@/components/showcase/sector-saas";
import { SectorSocial } from "@/components/showcase/sector-social";
import { Section } from "@/components/showcase/section";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

type Params = { params: Promise<{ category: string }> };

const pages = [
  { href: "/pages/article", name: "article-page" },
  { href: "/pages/help", name: "help-center" },
  { href: "/pages/integrations", name: "integrations-directory" },
  { href: "/pages/privacy", name: "legal-page" },
  { href: "/pages/coming-soon", name: "coming-soon" },
];

function screenLinks(name: string) {
  const used: Array<{ label: string; href: string }> = screens.filter((screen) => (screen.blocks as ReadonlyArray<string>).includes(name)).map((screen) => ({ label: screen.title, href: `/templates/screens/${screen.slug}` }));
  if ((sharedBlocks as ReadonlyArray<string>).includes(name)) used.unshift({ label: "Every app screen", href: "/templates#screens" });
  return used;
}

function PagesGrid() {
  return (
    <ul className="mx-auto grid max-w-content gap-4 px-[var(--fenix-gutter)] py-14 sm:grid-cols-2 2xl:grid-cols-3">
      {pages.map((page) => {
        const info = itemInfo(page.name);
        return (
          <li key={page.name} id={page.name} className="scroll-mt-28">
            <Link href={page.href} className="group/page flex h-full flex-col gap-2 rounded-3xl border border-border bg-card p-6 transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex items-center justify-between">
                <span className="text-title-sm">{info.title}</span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover/page:-translate-y-0.5 group-hover/page:translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="text-body-sm text-muted-foreground">{info.description}</span>
              <code className="mt-2 font-mono text-caption text-muted-foreground">@fenix-ui/{page.name}</code>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

const content: Record<BlockCategory, { sections: ReadonlyArray<{ id: string; label: string }>; node: ReactNode }> = {
  marketing: {
    sections: [
      { id: "opening", label: "Opening" },
      { id: "story", label: "Story" },
      { id: "closing", label: "Proof and closing" },
    ],
    node: (
      <>
        <CatalogGroup id="opening" eyebrow="Opening" title="Announcements, navbars, heroes and social proof" description="The first screen: six different heroes, from a centered one to one with a shader and a 3D product." />
        <BlocksOpening />
        <CatalogGroup id="story" eyebrow="Story" title="Features, numbers, story and content" description="The sections that explain the product, the company and why it is worth it." />
        <BlocksStory />
        <CatalogGroup id="closing" eyebrow="Proof and closing" title="Testimonials, pricing, forms and footers" description="The sections that persuade and convert, down to the footer." />
        <BlocksClosing />
      </>
    ),
  },
  app: { sections: [], node: <BlockList names={blockItems.app} links={screenLinks} /> },
  commerce: { sections: [], node: <SectorCommerce /> },
  fintech: { sections: [], node: <SectorFintech /> },
  ai: { sections: [], node: <SectorAi /> },
  social: { sections: [], node: <SectorSocial /> },
  saas: { sections: [], node: <SectorSaas /> },
  glass: {
    sections: [
      { id: "glass-blocks", label: "Blocks" },
      { id: "desktop", label: "Desktop" },
    ],
    node: (
      <>
        <Section id="glass-blocks" eyebrow="Blocks" title="Glass blocks" description="Tab bar, sidebar, Spotlight search, widgets, notifications, a formatting toolbar, a bottom sheet and a photo card.">
          <GlassBlocks />
        </Section>
        <Section id="desktop" eyebrow="Desktop" title="A desktop made of glass" description="Menu bar, player, control center and the dock: every piece is an installable block.">
          <GlassDesktop />
        </Section>
      </>
    ),
  },
  interactive: {
    sections: [
      { id: "interactive", label: "Interactive" },
      { id: "devices", label: "Devices" },
    ],
    node: (
      <>
        <CatalogGroup id="interactive" eyebrow="Interactive" title="Kanban, calendar, maps, terminal and comparisons" description="Blocks you use: drag the cards, browse the calendar, slide the comparison and watch notifications arrive." />
        <BlocksInteractive />
        <CatalogGroup id="devices" eyebrow="Devices" title="Laptop, phone and screen mockups" description="Frames with real React inside, used on the Liquid Glass page and on the landing page." />
        <BlockList names={["device-screen", "laptop-mockup", "phone-mockup"]} links={() => [{ label: "See them on Liquid Glass", href: "/liquid-glass#mockups" }]} />
      </>
    ),
  },
  pages: { sections: [], node: <PagesGrid /> },
};

export function generateStaticParams() {
  return blockCategories.map((category) => ({ category: category.slug }));
}

function find(slug: string) {
  return blockCategories.find((category) => category.slug === slug);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category } = await params;
  const meta = find(category);
  return { title: `${meta?.title ?? "Blocks"} · Blocks · Fenix UI`, description: meta && `${meta.description} React blocks for Tailwind CSS 4 and shadcn.` };
}

export default async function BlockCategoryPage({ params }: Params) {
  const { category } = await params;
  const meta = find(category);
  if (!meta) notFound();
  const { sections, node } = content[meta.slug];
  const count = blockItems[meta.slug].length;
  return (
    <>
      <SiteHeader current="blocks" sections={sections} />
      <main>
        <CatalogShell area="blocks" current={meta.slug}>
          <CatalogHero eyebrow={`Blocks · ${count} blocks`} title={meta.title} description={meta.description} />
          {node}
        </CatalogShell>
      </main>
      <SiteFooter />
      <Toaster position="bottom-right" />
    </>
  );
}
