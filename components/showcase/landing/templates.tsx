"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Section } from "@/components/showcase/landing/section";
import { templates, type TemplateSlug } from "@/components/showcase/templates-meta";
import { Button, buttonVariants } from "@/registry/fenix-ui/ui/button";

const order: ReadonlyArray<{ slug: TemplateSlug; text: string }> = [
  { slug: "bank", text: "An account people check every day, with tabs at the bottom on a phone." },
  { slug: "store", text: "A shop from the first visit to the return, with one cart across every page." },
  { slug: "assistant", text: "An AI app: chat, images, agents and voice." },
  { slug: "startup", text: "The site of a new product, ready for a launch." },
  { slug: "creator", text: "A feed with stories, a profile and its numbers." },
  { slug: "workspace", text: "A SaaS product with customers, billing and settings." },
];

const titles = new Map<string, string>(templates.map((template) => [template.slug, template.title]));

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
    <Section id="templates" title="Or start from a whole product" lead="Six complete apps and sites. Open one and use it. Install it, and every page arrives as routes in your Next.js project.">
      <ul ref={ref} className="-mx-[var(--fenix-gutter)] flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[var(--fenix-gutter)] px-[var(--fenix-gutter)] py-1 [scrollbar-width:none]">
        {order.map(({ slug, text }) => (
          <li key={slug} className="w-[min(40rem,82cqw)] shrink-0 snap-start">
            <Link href={`/templates/${slug}`} className="group block rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
              <Image src={`/templates/${slug}.jpg`} width={1200} height={750} sizes="(min-width: 48rem) 40rem, 82vw" alt="" className="aspect-[8/5] w-full rounded-2xl border border-border object-cover" />
              <h3 className="mt-3 text-title-sm group-hover:underline group-hover:underline-offset-4">{titles.get(slug)}</h3>
            </Link>
            <p className="text-body text-muted-foreground">{text}</p>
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
        <Link href="/templates" className={buttonVariants({ variant: "outline", size: "lg" })}>
          See all templates
        </Link>
      </div>
    </Section>
  );
}
