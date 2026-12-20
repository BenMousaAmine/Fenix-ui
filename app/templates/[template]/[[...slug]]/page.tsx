import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TemplateView } from "@/components/showcase/template-views";
import { templates } from "@/components/showcase/templates-meta";

type Params = { params: Promise<{ template: string; slug?: Array<string> }> };

export function generateStaticParams() {
  return templates.flatMap((template) => template.pages.map((page) => ({ template: template.slug, slug: page.path === "/" ? [] : page.path.slice(1).split("/") })));
}

function resolve(template: string, slug?: Array<string>) {
  const meta = templates.find((item) => item.slug === template);
  const path = slug && slug.length ? `/${slug.join("/")}` : "/";
  const page = meta?.pages.find((item) => item.path === path);
  return { meta, page };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { template, slug } = await params;
  const { meta, page } = resolve(template, slug);
  return { title: `${page?.title ?? "Page"} · ${meta?.title ?? "Template"} · Fenix UI`, description: meta?.description };
}

export default async function TemplatePage({ params }: Params) {
  const { template, slug } = await params;
  const { meta, page } = resolve(template, slug);
  if (!meta || !page) notFound();
  return <TemplateView template={meta.slug} path={page.path} />;
}
