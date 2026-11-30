import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlocksClosing } from "@/components/showcase/blocks-closing";
import { BlocksInteractive } from "@/components/showcase/blocks-extra";
import { BlocksOpening } from "@/components/showcase/blocks-opening";
import { BlocksStory } from "@/components/showcase/blocks-story";
import { SiteHeader } from "@/components/showcase/site-header";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Blocks · Fenix UI",
};

const sections = [
  { id: "opening", label: "Opening" },
  { id: "story", label: "Story" },
  { id: "closing", label: "Proof and closing" },
  { id: "interactive", label: "Interactive" },
  { id: "pages", label: "Pages" },
] as const;

const pages = [
  { href: "/pages/article", name: "article-page", title: "Article", text: "A table of contents that follows your reading, a progress bar and related articles." },
  { href: "/pages/help", name: "help-center", title: "Help center", text: "Instant search with the / shortcut, categories and most read articles." },
  { href: "/pages/integrations", name: "integrations-directory", title: "Integrations directory", text: "Search, category filters and a page for each integration." },
  { href: "/pages/privacy", name: "legal-page", title: "Legal page", text: "A short summary, a numbered table of contents and a printable version." },
  { href: "/pages/coming-soon", name: "coming-soon", title: "Coming soon", text: "A countdown over a shader and a waitlist signup." },
];

function GroupTitle({ id, eyebrow, title, description }: { id: string; eyebrow: string; title: string; description: string }) {
  return (
    <div id={id} className="scroll-mt-16 border-t border-border bg-muted/30">
      <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-14">
        <p className="font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>
        <h2 className="mt-2 text-title-lg">{title}</h2>
        <p className="mt-2 max-w-prose text-body text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

export default function BlocksPage() {
  return (
    <>
      <SiteHeader current="blocks" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-14 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · 57 landing blocks</p>
          <h1 className="mt-4 max-w-[20ch] text-display text-balance">Sections ready for any website.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Every block takes its content from typed props and ships with sample copy. Copy the command above a block to install it with all its dependencies.
          </p>
        </div>
        <GroupTitle id="opening" eyebrow="01 · Opening" title="Announcements, navbars, heroes and social proof" description="The first screen: six different heroes, from a centered one to one with a shader and a 3D product." />
        <BlocksOpening />
        <GroupTitle id="story" eyebrow="02 · Story" title="Features, numbers, story and content" description="The sections that explain the product, the company and who uses it." />
        <BlocksStory />
        <GroupTitle id="closing" eyebrow="03 · Proof and closing" title="Testimonials, pricing, forms and footers" description="The sections that persuade and convert, plus cookie banners and popups." />
        <BlocksClosing />
        <GroupTitle id="interactive" eyebrow="05 · Interactive" title="Kanban, calendar, maps, terminal and comparisons" description="Blocks you use: drag the cards, browse the calendar, slide the comparison and watch notifications arrive." />
        <BlocksInteractive />
        <GroupTitle id="pages" eyebrow="06 · Pages" title="Complete pages" description="Five full pages, each with the navbar and footer from the blocks above." />
        <div className="mx-auto grid max-w-content gap-4 px-[var(--fenix-gutter)] py-14 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => (
            <Link key={page.href} href={page.href} className="group/page flex flex-col gap-2 rounded-3xl border border-border bg-card p-6 transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-0.5 hover:shadow-md">
              <span className="flex items-center justify-between">
                <span className="text-title-sm">{page.title}</span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover/page:-translate-y-0.5 group-hover/page:translate-x-0.5" />
              </span>
              <span className="text-body-sm text-muted-foreground">{page.text}</span>
              <code className="mt-2 font-mono text-caption text-muted-foreground">@fenix-ui/{page.name}</code>
            </Link>
          ))}
        </div>
      </main>
      <Toaster position="bottom-right" />
    </>
  );
}
