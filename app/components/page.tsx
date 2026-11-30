import type { Metadata } from "next";
import Link from "next/link";
import { SlidersHorizontal, Table2 } from "lucide-react";
import { Section } from "@/components/showcase/section";
import { SiteHeader } from "@/components/showcase/site-header";
import { UiActions } from "@/components/showcase/ui-actions";
import { UiData } from "@/components/showcase/ui-data";
import { UiGuides, UiMedia } from "@/components/showcase/ui-extra";
import { UiFeedback } from "@/components/showcase/ui-feedback";
import { UiForms } from "@/components/showcase/ui-forms";
import { UiOverlays } from "@/components/showcase/ui-overlays";
import { ActionVariants, DataVariants, FeedbackVariants, FormVariants } from "@/components/showcase/ui-variants";
import { TablesOverview } from "@/components/showcase/tables-styles";
import { UiContent, UiNavigation, UiSelection } from "@/components/showcase/ui-wave2";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

export const metadata: Metadata = {
  title: "Components · Fenix UI",
};

const sections = [
  { id: "actions", label: "Actions" },
  { id: "forms", label: "Forms" },
  { id: "overlays", label: "Overlays" },
  { id: "feedback", label: "Feedback" },
  { id: "data", label: "Data" },
  { id: "selection", label: "Selection and dates" },
  { id: "navigation", label: "Navigation" },
  { id: "content", label: "Content" },
  { id: "table", label: "Table" },
  { id: "media", label: "Media and uploads" },
  { id: "guides", label: "Ratings and steps" },
] as const;

export default function ComponentsPage() {
  return (
    <>
      <SiteHeader current="components" sections={sections} />
      <main>
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] pb-12 pt-20">
          <p className="font-mono text-caption uppercase tracking-widest text-primary">Fenix UI · 61 components · every variant</p>
          <h1 className="mt-4 max-w-[18ch] text-display text-balance">The base components.</h1>
          <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
            Built on Base UI, with Fenix materials and springs. Each one installs with{" "}
            <code className="font-mono text-body">npx shadcn add @fenix-ui/name</code>.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/components/configurator" className={buttonVariants({ size: "lg" })}>
              <SlidersHorizontal />
              Open the configurator
            </Link>
            <Link href="/components/tables" className={buttonVariants({ size: "lg", variant: "outline" })}>
              <Table2 />
              All tables
            </Link>
          </div>
        </div>
        <Section id="actions" eyebrow="01 · Actions" title="Buttons, toggles and segmented controls" description="Press scales to 0.97 with the micro spring. The glass button uses the liquid material.">
          <div className="flex flex-col gap-12">
            <UiActions />
            <ActionVariants />
          </div>
        </Section>
        <Section id="forms" eyebrow="02 · Forms" title="Fields and controls" description="Labels, hints and errors are wired up automatically. Checkmarks and radio dots enter with the micro spring.">
          <div className="flex flex-col gap-12">
            <UiForms />
            <FormVariants />
          </div>
        </Section>
        <Section id="overlays" eyebrow="03 · Overlays" title="Dialogs, drawers, popovers and menus" description="Popovers and menus grow out of the button that opens them. Exits last 80% of the entrances.">
          <UiOverlays />
        </Section>
        <Section id="feedback" eyebrow="04 · Feedback" title="Toasts, progress, skeletons and spinners" description="Frosted glass toasts with swipe to dismiss, progress driven by the smooth spring.">
          <div className="flex flex-col gap-12">
            <UiFeedback />
            <FeedbackVariants />
          </div>
        </Section>
        <Section id="data" eyebrow="05 · Data" title="Badges, avatars, cards, tabs and accordions" description="Tab indicators slide, accordions animate the real height of their content.">
          <div className="flex flex-col gap-12">
            <UiData />
            <DataVariants />
          </div>
        </Section>
        <Section id="selection" eyebrow="06 · Selection and dates" title="Combobox, calendar, dates, numbers and codes" description="A localized calendar, ranges across two months, a searchable combobox with chips, and an OTP field with automatic paste.">
          <UiSelection />
        </Section>
        <Section id="navigation" eyebrow="07 · Navigation" title="Navbars, mega menus, breadcrumbs and command bars" description="The navbar turns to glass as you scroll and hides on the way down. The mega menu moves and resizes between items.">
          <UiNavigation />
        </Section>
        <Section id="content" eyebrow="08 · Content" title="Context menus, previews, scroll areas, sections and empty states" description="Small pieces that come back on every screen.">
          <UiContent />
        </Section>
        <Section id="table" eyebrow="09 · Table" title="Complete tables" description="Search, filters, sorting, selection, pagination, pinned columns, cards on mobile and 10,000 virtualized rows. Every case has its own demo.">
          <TablesOverview />
        </Section>
        <Section id="media" eyebrow="10 · Media and uploads" title="Carousel and file upload" description="The carousel snaps as it scrolls and works with arrows, dots, touch and keyboard. The uploader checks type and size, shows previews and progress.">
          <UiMedia />
        </Section>
        <Section id="guides" eyebrow="11 · Ratings and steps" title="Ratings, steppers, timelines and file trees" description="Half stars, horizontal or vertical steps, timelines with tones and a tree you can navigate like an editor.">
          <UiGuides />
        </Section>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-content px-[var(--fenix-gutter)] py-10 text-footnote text-muted-foreground">Fenix UI v0.1 · base components</div>
      </footer>
      <Toaster position="bottom-right" />
    </>
  );
}
