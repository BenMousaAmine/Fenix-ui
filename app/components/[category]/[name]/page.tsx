import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { actionsDocs } from "@/components/docs/actions";
import { contentDocs } from "@/components/docs/content";
import { dataDocs } from "@/components/docs/data";
import { componentHref, documentedCategories } from "@/components/docs/coverage";
import { feedbackDocs } from "@/components/docs/feedback";
import { formsDocs } from "@/components/docs/forms";
import { mediaDocs } from "@/components/docs/media";
import { navigationDocs } from "@/components/docs/navigation";
import { overlaysDocs } from "@/components/docs/overlays";
import type { DocExample } from "@/components/docs/types";
import { CatalogShell, componentCategories, itemInfo } from "@/components/showcase/catalog";
import { componentItems } from "@/components/showcase/catalog-meta";
import { CodeBlock, ExampleFrame, PropsTable } from "@/components/showcase/component-doc";
import { CopyCommand } from "@/components/showcase/copy-command";
import { exampleSource, highlight, type CodeLines } from "@/components/showcase/example-source";
import { SiteHeader } from "@/components/showcase/site-header";

type Params = { params: Promise<{ category: string; name: string }> };

const docs = { ...actionsDocs, ...formsDocs, ...overlaysDocs, ...navigationDocs, ...dataDocs, ...feedbackDocs, ...contentDocs, ...mediaDocs };

export const dynamicParams = false;

export function generateStaticParams() {
  return documentedCategories.flatMap((category) => componentItems[category].map((name) => ({ category, name })));
}

function find(category: string, name: string) {
  const meta = componentCategories.find((item) => item.slug === category);
  const doc = docs[name];
  if (!meta || !doc || !(componentItems[meta.slug] as ReadonlyArray<string>).includes(name)) return null;
  return { meta, doc };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { name } = await params;
  const info = itemInfo(name);
  return { title: `${info.title} · Components · Fenix UI`, description: info.description };
}

function DocSection({ id, title, description, children }: { id: string; title: string; description?: string; children: ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-32 flex-col gap-5">
      <div>
        <h2 className="text-title-sm">{title}</h2>
        {description && <p className="mt-1.5 max-w-prose text-body-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  );
}

function Example({ example, large = false }: { example: DocExample & { code: string; lines: CodeLines }; large?: boolean }) {
  const Demo = example.component;
  return (
    <ExampleFrame code={example.code} lines={example.lines} backdrop={example.backdrop} large={large}>
      <Demo />
    </ExampleFrame>
  );
}

export default async function ComponentPage({ params }: Params) {
  const { category, name } = await params;
  const found = find(category, name);
  if (!found) notFound();
  const { meta, doc } = found;
  const info = itemInfo(name);
  const examples = await Promise.all(
    doc.examples.map(async (example) => {
      const code = await exampleSource(example.file);
      return { ...example, code, lines: await highlight(code) };
    }),
  );
  const usage = await highlight(doc.usage);
  const [first, ...more] = examples;
  const names = componentItems[meta.slug];
  const index = names.indexOf(name);
  const neighbours = [
    { name: names[index - 1], label: "Previous", icon: <ArrowLeft className="size-4" aria-hidden="true" />, align: "items-start" },
    { name: names[index + 1], label: "Next", icon: <ArrowRight className="size-4" aria-hidden="true" />, align: "items-end text-right sm:col-start-2" },
  ];
  const sections = [{ id: "usage", label: "Usage" }, ...more.map((example) => ({ id: example.id, label: example.title })), { id: "api", label: "API" }];

  return (
    <>
      <SiteHeader current="components" sections={sections} />
      <main>
        <CatalogShell area="components" current={meta.slug} item={name}>
          <article className="mx-auto flex max-w-[52rem] flex-col gap-14 px-[var(--fenix-gutter)] pb-24 pt-12">
            <header className="flex flex-col gap-4">
              <Link href={`/components/${meta.slug}`} className="self-start font-mono text-caption uppercase tracking-widest text-primary hover:underline">
                Components · {meta.title}
              </Link>
              <h1 className="text-display text-balance">{info.title}</h1>
              <p className="max-w-prose text-body-lg text-muted-foreground">{info.description}</p>
              <div className="flex min-w-0">
                <CopyCommand command={`npx shadcn add @fenix-ui/${name}`} />
              </div>
            </header>
            {first && <Example example={first} large />}
            <DocSection id="usage" title="Usage">
              <CodeBlock code={doc.usage} lines={usage} />
            </DocSection>
            {more.map((example) => (
              <DocSection key={example.id} id={example.id} title={example.title} description={example.description}>
                <Example example={example} />
              </DocSection>
            ))}
            <DocSection id="api" title="API">
              <div className="flex flex-col gap-10">
                {doc.parts.map((part) => (
                  <PropsTable key={part.name} part={part} heading={doc.parts.length > 1} />
                ))}
              </div>
            </DocSection>
            <nav aria-label="More components" className="grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
              {neighbours.map((neighbour) =>
                neighbour.name ? (
                  <Link key={neighbour.label} href={componentHref(meta.slug, neighbour.name)} className={`flex flex-col gap-1 rounded-2xl border border-border bg-card p-4 transition-colors hover:bg-accent ${neighbour.align}`}>
                    <span className="flex items-center gap-1.5 text-caption text-muted-foreground">
                      {neighbour.label === "Previous" && neighbour.icon}
                      {neighbour.label}
                      {neighbour.label === "Next" && neighbour.icon}
                    </span>
                    <span className="text-body font-medium">{itemInfo(neighbour.name).title}</span>
                  </Link>
                ) : null,
              )}
            </nav>
          </article>
        </CatalogShell>
      </main>
    </>
  );
}
