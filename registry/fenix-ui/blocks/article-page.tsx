"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Check, Clock, Link2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/registry/fenix-ui/ui/breadcrumb";
import { Button } from "@/registry/fenix-ui/ui/button";

type ArticleSection = { id: string; title: string; body: ReactNode };

type ArticlePageProps = {
  category?: string;
  title?: string;
  excerpt?: string;
  author?: { name: string; role: string };
  date?: { label: string; value: string };
  minutes?: number;
  sections?: ReadonlyArray<ArticleSection>;
  related?: ReadonlyArray<{ title: string; href: string; category: string; hue: number }>;
  className?: string;
};

const defaultSections: ReadonlyArray<ArticleSection> = [
  {
    id: "problem",
    title: "The problem",
    body: (
      <>
        <p>Our tables worked great up to a hundred thousand rows. Then our largest customers started importing years of orders, and every filter took two seconds.</p>
        <p>Two seconds doesn&apos;t sound like much, but over a workday it adds up to lost minutes and, above all, broken focus.</p>
      </>
    ),
  },
  {
    id: "measure",
    title: "First, we measured",
    body: (
      <>
        <p>We recorded real interactions from fifty teams over two weeks. 70% of the time went into three operations: filtering, sorting and scrolling.</p>
        <blockquote>Optimizing without measuring is like dieting without a scale: you feel like you&apos;re making progress until you step on one.</blockquote>
      </>
    ),
  },
  {
    id: "solution",
    title: "The solution",
    body: (
      <>
        <p>We moved filtering and sorting into a dedicated worker, with indexes built in the background, and rendered only the visible rows.</p>
        <ul>
          <li>Incremental indexes updated on every change</li>
          <li>Virtualized rendering with estimated row heights</li>
          <li>Partial results shown after 16 milliseconds</li>
        </ul>
      </>
    ),
  },
  {
    id: "results",
    title: "The results",
    body: <p>Today a filter on a million rows responds in 80 milliseconds. But the best number is a different one: support requests about slowness dropped by 94%.</p>,
  },
];

function ReadingProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 300, damping: 40 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[var(--fenix-z-sticky)] h-0.5 origin-left bg-primary" style={{ scaleX: reduce ? scrollYProgress : scaleX }} />;
}

function ArticlePage({
  category = "Engineering",
  title = "Why we rewrote our table engine",
  excerpt = "How we went from 2 seconds to 80 milliseconds on a million rows, and what we learned along the way.",
  author = { name: "Claire Robinson", role: "Engineer" },
  date = { label: "November 18, 2026", value: "2026-11-18" },
  minutes = 9,
  sections = defaultSections,
  related = [
    { title: "Five automations every store should turn on", href: "#", category: "Guides", hue: 30 },
    { title: "The new mobile app design", href: "#", category: "Design", hue: 320 },
    { title: "How Lumen opened three stores in a year", href: "#", category: "Customers", hue: 160 },
  ],
  className,
}: ArticlePageProps) {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [sections]);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const initials = author.name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("");

  return (
    <article data-slot="article-page" className={cn("pb-24", className)}>
      <ReadingProgress />
      <BlockContainer className="max-w-4xl pt-16">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Blog</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{category}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Badge variant="soft" className="mt-8">
          {category}
        </Badge>
        <h1 className="mt-4 text-balance text-display tracking-tight">{title}</h1>
        <p className="mt-6 text-pretty text-body-lg text-muted-foreground">{excerpt}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4 border-y border-border py-4">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary text-footnote font-medium text-primary-foreground" aria-hidden="true">
            {initials}
          </span>
          <span className="flex flex-col">
            <span className="text-body-sm font-medium">{author.name}</span>
            <span className="text-footnote text-muted-foreground">
              {author.role} · <time dateTime={date.value}>{date.label}</time>
            </span>
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 text-footnote text-muted-foreground">
            <Clock className="size-4" aria-hidden="true" />
            {minutes} min read
          </span>
          <Button variant="outline" size="sm" onClick={share}>
            {copied ? <Check /> : <Link2 />}
            {copied ? "Link copied" : "Copy link"}
          </Button>
        </div>
      </BlockContainer>
      <BlockContainer className="mt-10 max-w-5xl">
        <div role="img" aria-label="Article cover" className="aspect-[2/1] rounded-3xl [background:radial-gradient(70%_90%_at_15%_10%,oklch(0.8_0.13_262),transparent),radial-gradient(60%_80%_at_90%_90%,oklch(0.6_0.18_300),transparent),oklch(0.55_0.15_250)]" />
      </BlockContainer>
      <BlockContainer className="mt-14 grid max-w-5xl gap-12 lg:grid-cols-[12rem_1fr]">
        <nav aria-label="In this article" className="hidden lg:block">
          <div className="sticky top-24 flex flex-col gap-1 border-l border-border">
            <p className="mb-2 pl-4 text-caption font-medium uppercase tracking-wider text-muted-foreground">In this article</p>
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active === section.id ? "location" : undefined}
                className="-ml-px border-l-2 border-transparent py-1 pl-4 text-body-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=location]:border-primary aria-[current=location]:text-foreground"
              >
                {section.title}
              </a>
            ))}
          </div>
        </nav>
        <div className="flex max-w-prose flex-col gap-5 text-body-lg [&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-6 [&_blockquote]:text-title-sm [&_blockquote]:text-pretty [&_li]:pl-1 [&_p]:text-pretty [&_p]:text-muted-foreground [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-muted-foreground [&_ul]:marker:text-primary">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="flex scroll-mt-24 flex-col gap-5">
              <h2 className="mt-6 text-title-lg">{section.title}</h2>
              {section.body}
            </section>
          ))}
        </div>
      </BlockContainer>
      <BlockContainer className="mt-24 max-w-5xl">
        <h2 className="text-title">Read next</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {related.map((post) => (
            <a key={post.title} href={post.href} className="group/related flex flex-col gap-3 rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
              <span aria-hidden="true" className="aspect-[16/10] rounded-2xl" style={{ background: `radial-gradient(80% 90% at 20% 10%, oklch(0.82 0.12 ${post.hue}), oklch(0.55 0.16 ${post.hue + 40}))` }} />
              <span className="text-footnote font-medium text-primary">{post.category}</span>
              <span className="text-body font-medium text-pretty group-hover/related:underline group-hover/related:underline-offset-4">{post.title}</span>
            </a>
          ))}
        </div>
      </BlockContainer>
    </article>
  );
}

export { ArticlePage };
