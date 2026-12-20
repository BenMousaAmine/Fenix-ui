"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import { CodeLinesView, CopyButton } from "@/components/showcase/component-doc";
import type { CodeLines } from "@/components/showcase/example-source";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type BlockFrameProps = {
  name: string;
  title: string;
  children: ReactNode;
  onReset?: () => void;
  actions?: ReactNode;
};

type BlockFile = { path: string; code: string; lines: CodeLines };

type Source = { status: "idle" | "loading" | "error" } | { status: "ready"; files: ReadonlyArray<BlockFile> };

export function BlockFrame({ name, title, children, onReset, actions }: BlockFrameProps) {
  const [copied, setCopied] = useState(false);
  const [view, setView] = useState<"preview" | "code">("preview");
  const [source, setSource] = useState<Source>({ status: "idle" });
  const command = `npx shadcn@latest add @fenix-ui/${name}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const load = () => {
    setSource({ status: "loading" });
    fetch(`/block-source/${name}`)
      .then((response) => (response.ok ? (response.json() as Promise<{ files: ReadonlyArray<BlockFile> }>) : Promise.reject(new Error(`${response.status}`))))
      .then((data) => setSource({ status: "ready", files: data.files }))
      .catch(() => setSource({ status: "error" }));
  };

  const show = (next: "preview" | "code") => {
    setView(next);
    if (next === "code" && source.status === "idle") load();
  };

  return (
    <div id={name} className="min-w-0 scroll-mt-16 border-t border-border">
      <div className="mx-auto flex max-w-content flex-wrap items-center gap-3 px-[var(--fenix-gutter)] py-3">
        <span className="text-body-sm font-medium">{title}</span>
        <button type="button" onClick={copy} className="inline-flex min-w-0 items-center gap-2 rounded-md bg-muted px-2 py-1 font-mono text-caption text-muted-foreground transition-colors hover:text-foreground">
          <span className="truncate">{command}</span>
          {copied ? <Check className="size-3.5 shrink-0 text-success-text" /> : <Copy className="size-3.5 shrink-0" />}
        </button>
        <div className="ml-auto flex items-center gap-2">
          {view === "preview" && actions}
          {view === "preview" && onReset && (
            <button type="button" onClick={onReset} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-caption text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              <RotateCcw className="size-3.5" />
              Reset
            </button>
          )}
          <SegmentedControl aria-label={`${title} view`} size="sm" value={view} onValueChange={show}>
            <SegmentedControlItem value="preview">Preview</SegmentedControlItem>
            <SegmentedControlItem value="code">Code</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>
      <div hidden={view !== "preview"} className="border-t border-dashed border-border">
        {children}
      </div>
      <div hidden={view !== "code"} className="border-t border-dashed border-border">
        <div className="mx-auto flex max-w-content flex-col gap-4 px-[var(--fenix-gutter)] py-6">
          {source.status === "loading" && <p className="text-footnote text-muted-foreground">Loading the code…</p>}
          {source.status === "error" && (
            <p className="flex items-center gap-2 text-footnote text-danger-text">
              The code could not be loaded.
              <button type="button" onClick={load} className="font-medium underline underline-offset-4">
                Try again
              </button>
            </p>
          )}
          {source.status === "ready" &&
            source.files.map((file) => (
              <figure key={file.path} className="min-w-0 overflow-hidden rounded-2xl bg-fenix-gray-12 dark:bg-black">
                <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 py-1.5 pl-4 pr-2 font-mono text-caption text-white/60">
                  <span className="truncate">{file.path}</span>
                  <CopyButton text={file.code} label={`Copy ${file.path}`} />
                </figcaption>
                <CodeLinesView lines={file.lines} className="max-h-[36rem]" />
              </figure>
            ))}
        </div>
      </div>
    </div>
  );
}
