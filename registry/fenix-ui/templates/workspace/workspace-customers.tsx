"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ResourceList } from "@/registry/fenix-ui/blocks/resource-list";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";
import { TemplateLink, useTemplateHref } from "@/registry/fenix-ui/templates/template-link";

export default function WorkspaceCustomers() {
  const router = useRouter();
  const to = useTemplateHref();
  const openDetail = useCallback(() => router.push(to("/customers/detail")), [router, to]);
  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-3 md:px-6">
        <p className="text-footnote text-muted-foreground">Open a customer's details to see history, notes and invoices.</p>
        <TemplateLink href="/customers/detail" className={buttonVariants({ size: "sm", variant: "outline" })}>
          Lumen Inc. details
          <ArrowUpRight />
        </TemplateLink>
      </div>
      <ResourceList onOpen={openDetail} />
    </div>
  );
}
