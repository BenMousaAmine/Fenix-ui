"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Source } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { hashOf } from "@/registry/fenix-ui/blocks/ai-demo-data";

function SourcesList({ sources, max = 3, className }: { sources: ReadonlyArray<Source>; max?: number; className?: string }) {
  const [all, setAll] = useState(false);
  const visible = all ? sources : sources.slice(0, max);
  const hidden = sources.length - visible.length;
  return (
    <div data-slot="sources-list" className={cn("flex flex-col gap-2", className)}>
      <p className="text-caption font-medium text-muted-foreground">Sources</p>
      <ul className="grid gap-2 sm:grid-cols-3">
        {visible.map((source) => (
          <li key={source.id}>
            <a href={source.url} target="_blank" rel="noreferrer" className="flex h-full flex-col gap-1.5 rounded-xl border border-border bg-card p-2.5 outline-none transition-colors hover:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring/50">
              <span className="flex items-center gap-1.5 text-caption text-muted-foreground">
                <span aria-hidden="true" className="flex size-4 items-center justify-center rounded text-[9px] font-bold text-white" style={{ background: `oklch(0.6 0.14 ${hashOf(source.domain) % 360})` }}>
                  {source.domain[0]?.toUpperCase()}
                </span>
                <span className="truncate">{source.domain}</span>
                <span className="ml-auto tabular-nums">{source.id}</span>
              </span>
              <span className="line-clamp-2 text-footnote font-medium">{source.title}</span>
            </a>
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <button type="button" onClick={() => setAll(true)} className="w-fit text-caption text-muted-foreground underline underline-offset-4 hover:text-foreground">
          Show {hidden} more {hidden === 1 ? "source" : "sources"}
        </button>
      )}
    </div>
  );
}

export { SourcesList };
