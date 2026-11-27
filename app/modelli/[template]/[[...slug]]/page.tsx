import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { views } from "@/components/showcase/template-views";
import { templates } from "@/components/showcase/templates-meta";

type Params = { params: Promise<{ template: string; slug?: Array<string> }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return templates.flatMap((template) => template.pages.map((page) => ({ template: template.slug, slug: page.path === "/" ? [] : page.path.slice(1).split("/") })));
}

function resolve(template: string, slug?: Array<string>) {
  const meta = templates.find((item) => item.slug === template);
  const path = slug && slug.length ? `/${slug.join("/")}` : "/";
  const page = meta?.pages.find((item) => item.path === path);
  const View = meta ? views[meta.slug][path] : undefined;
  return { meta, page, View };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { template, slug } = await params;
  const { meta, page } = resolve(template, slug);
  return { title: `${page?.title ?? "Pagina"} · ${meta?.title ?? "Modello"} · Fenix UI` };
}

export default async function TemplatePage({ params }: Params) {
  const { template, slug } = await params;
  const { View } = resolve(template, slug);
  if (!View) notFound();
  return <View />;
}
