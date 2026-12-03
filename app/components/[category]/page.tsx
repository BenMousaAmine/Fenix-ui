import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { componentHref, documentedCategories } from "@/components/docs/coverage";
import { CatalogHero, CatalogShell, componentCategories } from "@/components/showcase/catalog";
import { componentItems, type ComponentCategory } from "@/components/showcase/catalog-meta";
import { Section } from "@/components/showcase/section";
import { SiteHeader } from "@/components/showcase/site-header";
import { TablesOverview } from "@/components/showcase/tables-styles";
import { UiActions } from "@/components/showcase/ui-actions";
import { UiData } from "@/components/showcase/ui-data";
import { UiGuides, UiMedia } from "@/components/showcase/ui-extra";
import { UiFeedback } from "@/components/showcase/ui-feedback";
import { UiForms } from "@/components/showcase/ui-forms";
import { UiOverlays } from "@/components/showcase/ui-overlays";
import { ActionVariants, DataVariants, FeedbackVariants, FormVariants } from "@/components/showcase/ui-variants";
import { UiContent, UiNavigation, UiSelection } from "@/components/showcase/ui-wave2";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { Toaster } from "@/registry/fenix-ui/ui/toast";

type Params = { params: Promise<{ category: string }> };

type CategorySection = { id: string; label: string; title: string; description: string; node: ReactNode };

function stack(...nodes: ReadonlyArray<ReactNode>) {
  return <div className="flex flex-col gap-12">{nodes}</div>;
}

const content: Record<ComponentCategory, ReadonlyArray<CategorySection>> = {
  actions: [{ id: "actions", label: "Actions", title: "Buttons, toggles and segmented controls", description: "Press scales to 0.97 with the micro spring. The glass button uses the liquid material.", node: stack(<UiActions key="a" />, <ActionVariants key="b" />) }],
  forms: [
    { id: "fields", label: "Fields", title: "Fields and controls", description: "Labels, hints and errors are wired up automatically. Checkmarks and radio dots enter with the micro spring.", node: stack(<UiForms key="a" />, <FormVariants key="b" />) },
    { id: "selection", label: "Selection and dates", title: "Combobox, calendar, dates, numbers and codes", description: "A localized calendar, ranges across two months, a searchable combobox with chips, and an OTP field with automatic paste.", node: <UiSelection /> },
  ],
  overlays: [{ id: "overlays", label: "Overlays", title: "Dialogs, drawers, popovers and menus", description: "Popovers and menus grow out of the button that opens them. Exits last 80% of the entrances.", node: <UiOverlays /> }],
  feedback: [{ id: "feedback", label: "Feedback", title: "Toasts, progress, skeletons and spinners", description: "Frosted glass toasts with swipe to dismiss, progress driven by the smooth spring.", node: stack(<UiFeedback key="a" />, <FeedbackVariants key="b" />) }],
  data: [
    { id: "data", label: "Data", title: "Badges, avatars, cards, tabs and accordions", description: "Tab indicators slide, accordions animate the real height of their content.", node: stack(<UiData key="a" />, <DataVariants key="b" />) },
    {
      id: "tables",
      label: "Tables",
      title: "Complete tables",
      description: "Search, filters, sorting, selection, pagination, pinned columns, cards on mobile and 10,000 virtualized rows.",
      node: stack(
        <TablesOverview key="a" />,
        <Link key="b" href="/components/tables" className={buttonVariants({ variant: "outline", className: "self-start" })}>
          See every table variant
        </Link>,
      ),
    },
  ],
  navigation: [{ id: "navigation", label: "Navigation", title: "Navbars, mega menus, breadcrumbs and command bars", description: "The navbar turns to glass as you scroll and hides on the way down. The mega menu moves and resizes between items.", node: <UiNavigation /> }],
  content: [
    { id: "content", label: "Content", title: "Context menus, previews, scroll areas, sections and empty states", description: "Small pieces that come back on every screen.", node: <UiContent /> },
    { id: "guides", label: "Ratings and steps", title: "Ratings, steppers, timelines and file trees", description: "Half stars, horizontal or vertical steps, timelines with tones and a tree you can navigate like an editor.", node: <UiGuides /> },
  ],
  media: [{ id: "media", label: "Media", title: "Carousel and file upload", description: "The carousel snaps as it scrolls and works with arrows, dots, touch and keyboard. The uploader checks type and size, shows previews and progress.", node: <UiMedia /> }],
};

export const dynamicParams = false;

export function generateStaticParams() {
  return componentCategories.map((category) => ({ category: category.slug }));
}

function find(slug: string) {
  return componentCategories.find((category) => category.slug === slug);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category } = await params;
  return { title: `${find(category)?.title ?? "Components"} · Components · Fenix UI` };
}

export default async function ComponentCategoryPage({ params }: Params) {
  const { category } = await params;
  const meta = find(category);
  if (!meta) notFound();
  const sections = content[meta.slug];
  const names = componentItems[meta.slug];
  const documented = documentedCategories.includes(meta.slug);
  return (
    <>
      <SiteHeader current="components" sections={sections.length > 1 ? sections.map((section) => ({ id: section.id, label: section.label })) : []} />
      <main>
        <CatalogShell area="components" current={meta.slug}>
          <CatalogHero eyebrow={`Components · ${names.length} components`} title={meta.title} description={meta.description}>
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Components in this category">
              {names.map((name) => (
                <li key={name}>
                  {documented ? (
                    <Link href={componentHref(meta.slug, name)} className="block rounded-md bg-muted px-1.5 py-0.5 font-mono text-caption text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                      @fenix-ui/{name}
                    </Link>
                  ) : (
                    <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-caption text-muted-foreground">@fenix-ui/{name}</code>
                  )}
                </li>
              ))}
            </ul>
          </CatalogHero>
          {sections.map((section, index) => (
            <Section key={section.id} id={section.id} eyebrow={`${String(index + 1).padStart(2, "0")} · ${section.label}`} title={section.title} description={section.description}>
              {section.node}
            </Section>
          ))}
        </CatalogShell>
      </main>
      <Toaster position="bottom-right" />
    </>
  );
}
