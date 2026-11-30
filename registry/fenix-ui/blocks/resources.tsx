"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, BookOpen, FileText, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";

type ResourceKind = "guide" | "ebook" | "webinar";

type Resource = { id: string; kind: ResourceKind; title: string; meta: string; href: string; hue: number };

type ResourcesProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  resources?: ReadonlyArray<Resource>;
  className?: string;
};

const kinds: Record<ResourceKind, { label: string; icon: typeof BookOpen }> = {
  guide: { label: "Guide", icon: BookOpen },
  ebook: { label: "Ebook", icon: FileText },
  webinar: { label: "Webinar", icon: PlayCircle },
};

const defaultResources: ReadonlyArray<Resource> = [
  { id: "a", kind: "guide", title: "Set up your first reports in 20 minutes", meta: "8 min read", href: "#", hue: 262 },
  { id: "b", kind: "ebook", title: "The automation handbook for small businesses", meta: "42 pages", href: "#", hue: 30 },
  { id: "c", kind: "webinar", title: "Dynamic pricing: what actually works", meta: "52 minutes", href: "#", hue: 320 },
  { id: "d", kind: "guide", title: "Import data from Excel without errors", meta: "5 min read", href: "#", hue: 160 },
  { id: "e", kind: "webinar", title: "Executive dashboards, live", meta: "38 minutes", href: "#", hue: 200 },
  { id: "f", kind: "ebook", title: "Checklist for launching an online store", meta: "18 pages", href: "#", hue: 80 },
];

function Resources({
  eyebrow = "Resources",
  title = "Learn from teams who do it every day",
  description = "Practical guides, free ebooks and recorded webinars.",
  resources = defaultResources,
  className,
}: ResourcesProps) {
  const [filter, setFilter] = useState<ResourceKind | "all">("all");
  const visible = useMemo(() => resources.filter((resource) => filter === "all" || resource.kind === filter), [resources, filter]);
  const filters: ReadonlyArray<{ id: ResourceKind | "all"; label: string }> = [{ id: "all", label: "All" }, ...Object.entries(kinds).map(([id, kind]) => ({ id: id as ResourceKind, label: kind.label }))];

  return (
    <section data-slot="resources" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div role="group" aria-label="Filter by type" className="mt-10 flex flex-wrap justify-center gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className="rounded-full border border-border px-4 py-1.5 text-body-sm text-muted-foreground outline-none transition-colors hover:text-foreground aria-pressed:border-primary aria-pressed:bg-fenix-blue-3 aria-pressed:text-fenix-blue-11 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {item.label}
            </button>
          ))}
        </div>
        <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((resource) => {
              const kind = kinds[resource.kind];
              return (
                <motion.li key={resource.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={spring.smooth}>
                  <a href={resource.href} className="group/resource flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card outline-none transition-shadow hover:shadow-lg focus-visible:ring-3 focus-visible:ring-ring/50">
                    <div className="relative h-36" style={{ background: `radial-gradient(90% 90% at 10% 10%, oklch(0.78 0.13 ${resource.hue}), oklch(0.5 0.14 ${resource.hue + 40}))` }}>
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 text-caption font-medium text-white backdrop-blur">
                        <kind.icon className="size-3.5" aria-hidden="true" />
                        {kind.label}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-5">
                      <h3 className="text-body font-medium text-pretty">{resource.title}</h3>
                      <span className="mt-auto flex items-center justify-between text-footnote text-muted-foreground">
                        {resource.meta}
                        <ArrowUpRight className="size-4 transition-transform duration-150 group-hover/resource:-translate-y-0.5 group-hover/resource:translate-x-0.5" />
                      </span>
                    </div>
                  </a>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </BlockContainer>
    </section>
  );
}

export { Resources };
