import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { componentDocs } from "@/components/docs/all";
import { componentHref } from "@/components/docs/coverage";
import { CatalogHero, CatalogShell, componentCategories, itemInfo } from "@/components/showcase/catalog";
import { componentItems } from "@/components/showcase/catalog-meta";
import { ExampleFrame } from "@/components/showcase/component-doc";
import { exampleSource, highlight } from "@/components/showcase/example-source";
import { Section } from "@/components/showcase/section";
import { SiteFooter } from "@/components/showcase/site-footer";
import { SiteHeader } from "@/components/showcase/site-header";
import { TablesOverview } from "@/components/showcase/tables-styles";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type Params = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return componentCategories.map((category) => ({ category: category.slug }));
}

function find(slug: string) {
  return componentCategories.find((category) => category.slug === slug);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category } = await params;
  const meta = find(category);
  return { title: `${meta?.title ?? "Components"} · Components · Fenix UI`, description: meta && `${meta.description} React components for Tailwind CSS 4 and shadcn.` };
}

export default async function ComponentCategoryPage({ params }: Params) {
  const { category } = await params;
  const meta = find(category);
  if (!meta) notFound();
  const names = componentItems[meta.slug];
  const entries = await Promise.all(
    names.map(async (name) => {
      const example = componentDocs[name]?.examples[0];
      if (!example) return { name, info: itemInfo(name), example: null };
      const code = await exampleSource(example.file);
      return { name, info: itemInfo(name), example: { ...example, code, lines: await highlight(code) } };
    }),
  );
  const tables = meta.slug === "data";
  const sections = [...entries.map((entry) => ({ id: entry.name, label: entry.info.title })), ...(tables ? [{ id: "tables", label: "Complete tables" }] : [])];

  return (
    <>
      <SiteHeader current="components" sections={sections} />
      <main>
        <CatalogShell area="components" current={meta.slug}>
          <CatalogHero eyebrow={`Components · ${names.length} components`} title={meta.title} description={meta.description}>
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Components in this category">
              {names.map((name) => (
                <li key={name}>
                  <Link href={componentHref(meta.slug, name)} className="block rounded-md bg-muted px-1.5 py-0.5 font-mono text-caption text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                    @fenix-ui/{name}
                  </Link>
                </li>
              ))}
            </ul>
          </CatalogHero>
          {entries.map((entry) => {
            const Demo = entry.example?.component;
            return (
              <Section key={entry.name} id={entry.name} eyebrow={`@fenix-ui/${entry.name}`} title={entry.info.title} description={entry.info.description}>
                <div className="flex flex-col gap-4">
                  {entry.example && Demo && (
                    <ExampleFrame code={entry.example.code} lines={entry.example.lines} backdrop={entry.example.backdrop}>
                      <Demo />
                    </ExampleFrame>
                  )}
                  <Link href={componentHref(meta.slug, entry.name)} className="inline-flex items-center gap-1 self-start text-body-sm font-medium text-primary hover:underline">
                    All examples and API
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </Section>
            );
          })}
          {tables && (
            <Section id="tables" eyebrow="Tables" title="Complete tables" description="Search, filters, sorting, selection, pagination, pinned columns, cards on mobile and 10,000 virtualized rows.">
              <div className="flex flex-col gap-12">
                <TablesOverview />
                <Link href="/components/tables" className={buttonVariants({ variant: "outline", className: "self-start" })}>
                  See every table variant
                </Link>
              </div>
            </Section>
          )}
        </CatalogShell>
      </main>
      <SiteFooter />
    </>
  );
}
