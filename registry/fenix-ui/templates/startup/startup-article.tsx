"use client";

import { ArticlePage } from "@/registry/fenix-ui/blocks/article-page";
import { Cta } from "@/registry/fenix-ui/blocks/cta";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function StartupArticle() {
  const to = useTemplateHref();
  return (
    <>
      <ArticlePage
        related={[
          { title: "How we cut returns by 30%", href: to("/blog"), category: "Customers", hue: 150 },
          { title: "Automations: five recipes to copy", href: to("/blog"), category: "Guides", hue: 30 },
          { title: "How we work remotely", href: to("/blog"), category: "Team", hue: 262 },
        ]}
      />
      <Cta title="Want to try Orbit on your store?" primary={{ label: "Get started for free", href: to("/login") }} secondary={{ label: "Back to the blog", href: to("/blog") }} />
    </>
  );
}
