"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CodeBlock } from "@/components/site/copy";
import { Section } from "@/components/sections/section";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { addCommand } from "@/lib/library";

type Template = { slug: string; title: string; text: string; pages: string };

const templates: ReadonlyArray<Template> = [
  { slug: "bank", title: "Bank", text: "An account people check every day, with tabs at the bottom on a phone.", pages: "Account, cards, payments, investments, invoices" },
  { slug: "store", title: "Store", text: "A shop from the first visit to the return, with one cart across every page.", pages: "Home, category, product, checkout, account, returns" },
  { slug: "assistant", title: "Assistant", text: "An AI app: chat, images, agents and voice.", pages: "Chat, images, agents, voice, usage" },
  { slug: "startup", title: "Startup", text: "The site of a new product, ready for a launch.", pages: "Home, pricing, changelog, blog, article, contact, sign in" },
  { slug: "creator", title: "Creator", text: "A feed with stories, a profile and its numbers.", pages: "Feed, profile, explore, media, analytics" },
  { slug: "workspace", title: "Workspace", text: "A SaaS product with customers, billing and settings.", pages: "Overview, customers, integrations, billing, settings" },
];

function TemplateDialog({ template }: { template: Template }) {
  return (
    <Dialog>
      <DialogTrigger aria-label={`Open ${template.title}`} className="block w-full overflow-hidden rounded-2xl border border-border outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <img src={`./templates/${template.slug}.jpg`} width={1200} height={750} alt={`Home page of the ${template.title} template`} loading="lazy" className="aspect-[8/5] w-full object-cover" />
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-4xl">
        <DialogTitle>{template.title}</DialogTitle>
        <DialogDescription>{template.pages}</DialogDescription>
        <img src={`./templates/${template.slug}.jpg`} width={1200} height={750} alt={`Home page of the ${template.title} template`} className="w-full rounded-xl border border-border" />
        <CodeBlock code={addCommand(`template-${template.slug}`)} />
      </DialogContent>
    </Dialog>
  );
}

function useSlider() {
  const ref = useRef<HTMLUListElement>(null);

  function move(direction: 1 | -1) {
    const list = ref.current;
    const card = list?.firstElementChild;
    if (!list || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: direction * card.getBoundingClientRect().width, behavior: reduce ? "auto" : "smooth" });
  }

  return { ref, move };
}

export function Templates() {
  const { ref, move } = useSlider();
  return (
    <Section id="templates" title="Or start from a whole product" lead="Six complete apps and sites. Install one, and every page arrives as routes in your Next.js project.">
      <ul ref={ref} tabIndex={0} aria-label="Templates" className="-mx-[var(--fenix-gutter)] flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[var(--fenix-gutter)] px-[var(--fenix-gutter)] pb-2 outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50">
        {templates.map((template) => (
          <li key={template.slug} className="w-[min(40rem,82cqw)] shrink-0 snap-start">
            <TemplateDialog template={template} />
            <h3 className="mt-3 text-title-sm">{template.title}</h3>
            <p className="text-body text-muted-foreground">{template.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex gap-2">
        <Button variant="outline" size="icon-lg" aria-label="Previous template" onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" />
        </Button>
        <Button variant="outline" size="icon-lg" aria-label="Next template" onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    </Section>
  );
}
