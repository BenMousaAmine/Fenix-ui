"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Baby, GraduationCap, HeartPulse, Laptop, MapPin, Palmtree } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";

type Job = { id: string; title: string; team: string; location: string; type: string; remote: boolean; href: string };

type CareersProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  perks?: ReadonlyArray<{ icon: LucideIcon; title: string }>;
  jobs?: ReadonlyArray<Job>;
  className?: string;
};

function Careers({
  eyebrow = "Careers",
  title = "We're looking for curious people",
  description = "We work remotely across the US and Europe, with offices in New York, Lisbon and Berlin for anyone who wants them.",
  perks = [
    { icon: Laptop, title: "Remote across the US and Europe" },
    { icon: Palmtree, title: "30 days of vacation" },
    { icon: HeartPulse, title: "Health insurance" },
    { icon: GraduationCap, title: "$1,500 a year for learning" },
    { icon: Baby, title: "20 weeks of parental leave" },
  ],
  jobs = [
    { id: "j1", title: "Senior frontend engineer", team: "Engineering", location: "New York or remote", type: "Full-time", remote: true, href: "#" },
    { id: "j2", title: "Backend engineer, payments", team: "Engineering", location: "Berlin or remote", type: "Full-time", remote: true, href: "#" },
    { id: "j3", title: "Product designer", team: "Design", location: "Lisbon", type: "Full-time", remote: false, href: "#" },
    { id: "j4", title: "Customer success manager", team: "Customers", location: "New York", type: "Full-time", remote: false, href: "#" },
    { id: "j5", title: "Content designer", team: "Design", location: "Remote", type: "Part-time", remote: true, href: "#" },
  ],
  className,
}: CareersProps) {
  const teams = useMemo(() => ["All", ...Array.from(new Set(jobs.map((job) => job.team)))], [jobs]);
  const [team, setTeam] = useState("All");
  const visible = jobs.filter((job) => team === "All" || job.team === team);

  return (
    <section data-slot="careers" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <ul className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {perks.map((perk) => (
            <li key={perk.title} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-body-sm">
              <perk.icon className="size-4 text-primary" aria-hidden="true" />
              {perk.title}
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-14 max-w-3xl">
          <div role="group" aria-label="Filter by team" className="flex flex-wrap gap-2">
            {teams.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={team === item}
                onClick={() => setTeam(item)}
                className="rounded-full px-3 py-1.5 text-body-sm text-muted-foreground outline-none transition-colors hover:text-foreground aria-pressed:bg-foreground aria-pressed:text-background focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {item}
              </button>
            ))}
            <span className="ml-auto self-center text-footnote text-muted-foreground" aria-live="polite">
              {visible.length} {visible.length === 1 ? "open position" : "open positions"}
            </span>
          </div>
          <motion.ul layout className="mt-6 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card">
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((job) => (
                <motion.li key={job.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={spring.snappy}>
                  <a href={job.href} className="group/job flex items-center gap-4 p-5 outline-none transition-colors hover:bg-accent/50 focus-visible:bg-accent/50">
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <span className="text-body font-medium">{job.title}</span>
                      <span className="flex flex-wrap items-center gap-2 text-footnote text-muted-foreground">
                        <span>{job.team}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {job.location}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{job.type}</span>
                        {job.remote && (
                          <Badge variant="success" size="sm">
                            Remote
                          </Badge>
                        )}
                      </span>
                    </div>
                    <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform duration-150 group-hover/job:-translate-y-0.5 group-hover/job:translate-x-0.5" aria-hidden="true" />
                  </a>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </BlockContainer>
    </section>
  );
}

export { Careers };
