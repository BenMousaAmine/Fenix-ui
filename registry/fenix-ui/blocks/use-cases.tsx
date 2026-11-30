"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { Briefcase, Building2, ShoppingBag, Store } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";

type UseCase = { title: string; text: string; metric: string };

type Sector = { id: string; label: string; icon: LucideIcon; headline: string; cases: ReadonlyArray<UseCase> };

type UseCasesProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  sectors?: ReadonlyArray<Sector>;
  className?: string;
};

const defaultSectors: ReadonlyArray<Sector> = [
  {
    id: "ecommerce",
    label: "E-commerce",
    icon: ShoppingBag,
    headline: "Sell on every channel without losing track",
    cases: [
      { title: "Synced inventory", text: "Shopify, Amazon and your physical store read from the same warehouse.", metric: "0 canceled orders" },
      { title: "Loyal customers", text: "Automatic segments for anyone who hasn't bought in 60 days.", metric: "+22% repeat purchases" },
      { title: "Fast returns", text: "Labels and refunds start from the same screen.", metric: "−40% time per return" },
    ],
  },
  {
    id: "agencies",
    label: "Agencies",
    icon: Briefcase,
    headline: "Every client, every hour, every margin",
    cases: [
      { title: "Automatic timesheets", text: "Hours are logged from your calendar and tasks.", metric: "−3 h a week" },
      { title: "Margins by project", text: "See right away which clients are actually profitable.", metric: "+15% margin" },
      { title: "Client reports", text: "A link that is always up to date instead of the Friday PDF.", metric: "1 click" },
    ],
  },
  {
    id: "retail",
    label: "Retail",
    icon: Store,
    headline: "Your register and your back office, finally together",
    cases: [
      { title: "Sales by shift", text: "Find out which hours and which staff sell the most.", metric: "+9% average basket" },
      { title: "Automatic reorders", text: "Supplier orders go out when stock drops below a threshold.", metric: "0 empty shelves" },
      { title: "Loyalty", text: "Points and promotions without plastic cards.", metric: "+31% members" },
    ],
  },
  {
    id: "smb",
    label: "Small business",
    icon: Building2,
    headline: "Business software that grows with you",
    cases: [
      { title: "Approvals", text: "Approve expenses and purchases from your phone.", metric: "2 min per request" },
      { title: "Invoices", text: "Issuing, sending and automatic payment reminders.", metric: "−18 days to get paid" },
      { title: "Executive dashboard", text: "The numbers that matter on a single page.", metric: "1 screen" },
    ],
  },
];

function UseCases({
  eyebrow = "For your industry",
  title = "The same tool, shaped around how you work",
  description = "Pick your industry and see what businesses like yours do with it every day.",
  sectors = defaultSectors,
  className,
}: UseCasesProps) {
  const [active, setActive] = useState(sectors[0]?.id ?? "");
  const current = sectors.find((sector) => sector.id === active) ?? sectors[0];

  return (
    <section data-slot="use-cases" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div role="tablist" aria-label="Industries" className="mt-12 flex flex-wrap justify-center gap-2">
          {sectors.map((sector) => (
            <button
              key={sector.id}
              type="button"
              role="tab"
              aria-selected={sector.id === current?.id}
              onClick={() => setActive(sector.id)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-body-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground aria-selected:border-foreground aria-selected:bg-foreground aria-selected:text-background focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <sector.icon className="size-4" />
              {sector.label}
            </button>
          ))}
        </div>
        {current && (
          <div role="tabpanel" aria-label={current.label} className="mt-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={current.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={spring.smooth} className="flex flex-col gap-6">
                <h3 className="text-center text-title-lg text-balance">{current.headline}</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {current.cases.map((item) => (
                    <div key={item.title} className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-6">
                      <span className="w-fit rounded-full bg-success-soft px-2.5 py-1 text-caption font-medium text-success-text">{item.metric}</span>
                      <h4 className="text-title-sm">{item.title}</h4>
                      <p className="text-body-sm text-muted-foreground">{item.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </BlockContainer>
    </section>
  );
}

export { UseCases };
