"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, BookOpen, FileText, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";

type ResourceKind = "guida" | "ebook" | "webinar";

type Resource = { id: string; kind: ResourceKind; title: string; meta: string; href: string; hue: number };

type ResourcesProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  resources?: ReadonlyArray<Resource>;
  className?: string;
};

const kinds: Record<ResourceKind, { label: string; icon: typeof BookOpen }> = {
  guida: { label: "Guida", icon: BookOpen },
  ebook: { label: "Ebook", icon: FileText },
  webinar: { label: "Webinar", icon: PlayCircle },
};

const defaultResources: ReadonlyArray<Resource> = [
  { id: "a", kind: "guida", title: "Come impostare i primi report in 20 minuti", meta: "8 min di lettura", href: "#", hue: 262 },
  { id: "b", kind: "ebook", title: "Il manuale delle automazioni per PMI", meta: "42 pagine", href: "#", hue: 30 },
  { id: "c", kind: "webinar", title: "Prezzi dinamici: cosa funziona davvero", meta: "52 minuti", href: "#", hue: 320 },
  { id: "d", kind: "guida", title: "Importare i dati da Excel senza errori", meta: "5 min di lettura", href: "#", hue: 160 },
  { id: "e", kind: "webinar", title: "Dashboard per la direzione, dal vivo", meta: "38 minuti", href: "#", hue: 200 },
  { id: "f", kind: "ebook", title: "Checklist per il lancio di un e-commerce", meta: "18 pagine", href: "#", hue: 80 },
];

function Resources({
  eyebrow = "Risorse",
  title = "Impara dai team che lo fanno ogni giorno",
  description = "Guide pratiche, ebook gratuiti e webinar registrati.",
  resources = defaultResources,
  className,
}: ResourcesProps) {
  const [filter, setFilter] = useState<ResourceKind | "tutti">("tutti");
  const visible = useMemo(() => resources.filter((resource) => filter === "tutti" || resource.kind === filter), [resources, filter]);
  const filters: ReadonlyArray<{ id: ResourceKind | "tutti"; label: string }> = [{ id: "tutti", label: "Tutti" }, ...Object.entries(kinds).map(([id, kind]) => ({ id: id as ResourceKind, label: kind.label }))];

  return (
    <section data-slot="resources" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div role="group" aria-label="Filtra per tipo" className="mt-10 flex flex-wrap justify-center gap-2">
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
