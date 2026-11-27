"use client";

import { ArrowUpRight } from "lucide-react";
import { ResourceList } from "@/registry/fenix-ui/blocks/resource-list";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { TemplateLink } from "@/registry/fenix-ui/templates/template-link";

export default function WorkspaceClienti() {
  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-3 md:px-6">
        <p className="text-footnote text-muted-foreground">Apri la scheda di un cliente per vedere cronologia, note e fatture.</p>
        <TemplateLink href="/clienti/scheda" className={buttonVariants({ size: "sm", variant: "outline" })}>
          Scheda di Lumen Srl
          <ArrowUpRight />
        </TemplateLink>
      </div>
      <ResourceList />
    </div>
  );
}
