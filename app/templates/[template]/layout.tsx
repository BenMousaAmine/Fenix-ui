import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { PreviewBar } from "@/components/showcase/preview-bar";
import { TemplateShell } from "@/components/showcase/template-views";
import { templates } from "@/components/showcase/templates-meta";

export function generateStaticParams() {
  return templates.map((template) => ({ template: template.slug }));
}

export default async function TemplateLayout({ children, params }: { children: ReactNode; params: Promise<{ template: string }> }) {
  const { template } = await params;
  const meta = templates.find((item) => item.slug === template);
  if (!meta) notFound();
  return (
    <>
      <TemplateShell template={meta.slug} base={`/templates/${meta.slug}`}>
        {children}
      </TemplateShell>
      <PreviewBar />
    </>
  );
}
