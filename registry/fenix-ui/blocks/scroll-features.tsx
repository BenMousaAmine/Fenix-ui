"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ProductMock } from "@/registry/fenix-ui/blocks/product-mock";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { ScrollStory } from "@/registry/fenix-ui/effects/scroll-story";

type ScrollFeature = { id: string; title: string; text: string; media: ReactNode };

type ScrollFeaturesProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  steps?: ReadonlyArray<ScrollFeature>;
  className?: string;
};

function MediaFrame({ children, hue }: { children: ReactNode; hue: number }) {
  return (
    <div className="flex size-full items-center justify-center p-8" style={{ background: `radial-gradient(120% 90% at 0% 0%, oklch(0.75 0.14 ${hue} / 0.35), transparent 60%), var(--muted)` }}>
      {children}
    </div>
  );
}

const defaultSteps: ReadonlyArray<ScrollFeature> = [
  { id: "collect", title: "Collect data from every channel", text: "Online store, retail and marketplaces flow into a single table, updated every minute.", media: <MediaFrame hue={262}><ProductMock variant="table" /></MediaFrame> },
  { id: "understand", title: "Understand what's happening", text: "Charts and segments show you who buys what and when, without writing a single formula.", media: <MediaFrame hue={200}><ProductMock variant="dashboard" /></MediaFrame> },
  { id: "act", title: "Act before your competitors do", text: "Campaigns and promotions launch on their own when a customer's behavior changes.", media: <MediaFrame hue={320}><ProductMock variant="editor" /></MediaFrame> },
];

function ScrollFeatures({
  eyebrow = "From data to action",
  title = "Three steps, zero spreadsheets",
  description = "Scroll to see how a team that uses Fenix every day works.",
  steps = defaultSteps,
  className,
}: ScrollFeaturesProps) {
  return (
    <section data-slot="scroll-features" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="start" />
        <ScrollStory steps={steps} className="mt-8" />
      </BlockContainer>
    </section>
  );
}

export { ScrollFeatures };
