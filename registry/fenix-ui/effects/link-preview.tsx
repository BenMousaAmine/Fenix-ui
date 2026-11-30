"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/fenix-ui/ui/hover-card";

export type LinkPreviewData = {
  title: string;
  description?: string;
  site?: string;
  image?: string;
  art?: ReactNode;
};

type LinkPreviewProps = {
  href: string;
  preview: LinkPreviewData;
  children: ReactNode;
  className?: string;
};

function LinkPreview({ href, preview, children, className }: LinkPreviewProps) {
  return (
    <HoverCard>
      <HoverCardTrigger
        href={href}
        render={<a />}
        delay={250}
        className={cn("font-medium text-primary underline decoration-primary/40 underline-offset-4 outline-none transition-colors hover:decoration-primary focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      >
        {children}
      </HoverCardTrigger>
      <HoverCardContent side="top" className="w-80 overflow-hidden p-0">
        <div className="aspect-[1.91/1] w-full overflow-hidden bg-muted">
          {preview.image ? <img src={preview.image} alt="" className="size-full object-cover" /> : preview.art}
        </div>
        <div className="flex flex-col gap-1 p-4">
          {preview.site && (
            <span className="flex items-center gap-1 text-caption text-muted-foreground">
              {preview.site}
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </span>
          )}
          <span className="text-body-sm font-semibold">{preview.title}</span>
          {preview.description && <span className="line-clamp-2 text-footnote text-muted-foreground">{preview.description}</span>}
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

export { LinkPreview };
