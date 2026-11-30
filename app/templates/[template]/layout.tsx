import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { BackToTemplates } from "@/components/showcase/back-to-templates";
import { shells } from "@/components/showcase/template-views";
import { templates, type TemplateSlug } from "@/components/showcase/templates-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return templates.map((template) => ({ template: template.slug }));
}

export default async function TemplateLayout({ children, params }: { children: ReactNode; params: Promise<{ template: string }> }) {
  const { template } = await params;
  const Shell = shells[template as TemplateSlug];
  if (!Shell) notFound();
  return (
    <>
      <Shell base={`/templates/${template}`}>{children}</Shell>
      <BackToTemplates />
    </>
  );
}
