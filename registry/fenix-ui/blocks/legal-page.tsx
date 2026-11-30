"use client";

import type { ReactNode } from "react";
import { Printer } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Button } from "@/registry/fenix-ui/ui/button";

type LegalSection = { id: string; title: string; body: ReactNode };

type LegalPageProps = {
  title?: string;
  updated?: { label: string; value: string };
  summary?: ReadonlyArray<string>;
  sections?: ReadonlyArray<LegalSection>;
  className?: string;
};

const defaultSections: ReadonlyArray<LegalSection> = [
  { id: "controller", title: "Who controls your data", body: <p>The data controller is Fenix Inc., located at 123 Market Street, New York, NY 10001. You can email us at privacy@fenix.example with any questions.</p> },
  {
    id: "data",
    title: "What data we collect",
    body: (
      <>
        <p>We only collect the data we need to provide the service:</p>
        <ul>
          <li>account data, such as name, email and company;</li>
          <li>data you upload to the service, such as customers and orders;</li>
          <li>technical data, such as IP address and device type.</li>
        </ul>
      </>
    ),
  },
  { id: "purpose", title: "Why we use it", body: <p>We use your data to provide the service, support you, improve the product and meet our legal obligations. We never sell your data to third parties.</p> },
  { id: "retention", title: "How long we keep it", body: <p>We keep your data for the full length of the contract and for 30 days after, unless the law requires us to keep it longer.</p> },
  { id: "rights", title: "Your rights", body: <p>You can ask at any time to access, correct or delete your data, or to receive a copy of it. You also have the right to file a complaint with your data protection authority.</p> },
];

function LegalPage({
  title = "Privacy policy",
  updated = { label: "November 1, 2026", value: "2026-11-01" },
  summary = ["We only collect the data the service needs.", "Your data stays on servers in the US.", "We never sell your data to anyone.", "You can delete everything whenever you want."],
  sections = defaultSections,
  className,
}: LegalPageProps) {
  return (
    <div data-slot="legal-page" className={cn("pb-24 pt-16", className)}>
      <BlockContainer className="max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-8">
          <div>
            <h1 className="text-display tracking-tight">{title}</h1>
            <p className="mt-3 text-body-sm text-muted-foreground">
              Last updated: <time dateTime={updated.value}>{updated.label}</time>
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => window.print()} className="print:hidden">
            <Printer />
            Print
          </Button>
        </div>
        <div className="mt-10 grid gap-12 lg:grid-cols-[14rem_1fr]">
          <nav aria-label="Contents" className="print:hidden">
            <ol className="sticky top-24 flex flex-col gap-2 text-body-sm">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="flex gap-2 text-muted-foreground transition-colors hover:text-foreground">
                    <span className="font-mono text-caption tabular-nums text-primary">{String(index + 1).padStart(2, "0")}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="flex max-w-prose flex-col gap-10">
            <aside className="rounded-3xl border border-border bg-muted/50 p-6">
              <h2 className="text-body font-medium">In short</h2>
              <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-body-sm text-muted-foreground marker:text-primary">
                {summary.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} className="flex scroll-mt-24 flex-col gap-4 text-body text-muted-foreground [&_li]:pl-1 [&_ul]:list-disc [&_ul]:pl-6">
                <h2 className="flex gap-3 text-title text-foreground">
                  <span className="font-mono text-body tabular-nums text-primary">{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                {section.body}
              </section>
            ))}
          </div>
        </div>
      </BlockContainer>
    </div>
  );
}

export { LegalPage };
