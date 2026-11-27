"use client";

import { Blog } from "@/registry/fenix-ui/blocks/blog";
import { Newsletter } from "@/registry/fenix-ui/blocks/newsletter";
import { useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function StartupBlog() {
  const to = useTemplateHref();
  return (
    <>
      <Blog postHref={() => to("/blog/articolo")} allHref={to("/blog")} />
      <Newsletter />
    </>
  );
}
