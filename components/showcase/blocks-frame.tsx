"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, RotateCcw } from "lucide-react";

type BlockFrameProps = {
  name: string;
  title: string;
  children: ReactNode;
  onReset?: () => void;
  actions?: ReactNode;
};

export function BlockFrame({ name, title, children, onReset, actions }: BlockFrameProps) {
  const [copied, setCopied] = useState(false);
  const command = `npx shadcn add @fenix-ui/${name}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id={name} className="scroll-mt-16 border-t border-border">
      <div className="mx-auto flex max-w-content flex-wrap items-center gap-3 px-[var(--fenix-gutter)] py-3">
        <span className="text-body-sm font-medium">{title}</span>
        <button type="button" onClick={copy} className="inline-flex min-w-0 items-center gap-2 rounded-md bg-muted px-2 py-1 font-mono text-caption text-muted-foreground transition-colors hover:text-foreground">
          <span className="truncate">{command}</span>
          {copied ? <Check className="size-3.5 shrink-0 text-success-text" /> : <Copy className="size-3.5 shrink-0" />}
        </button>
        <div className="ml-auto flex items-center gap-2">
          {actions}
          {onReset && (
            <button type="button" onClick={onReset} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-caption text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              <RotateCcw className="size-3.5" />
              Ripristina
            </button>
          )}
        </div>
      </div>
      <div className="border-t border-dashed border-border">{children}</div>
    </div>
  );
}

export function BackToBlocks() {
  return (
    <Link
      href="/blocchi#pagine"
      data-material="frosted-thick"
      className="fixed bottom-4 right-4 z-[var(--fenix-z-toast)] inline-flex items-center gap-2 rounded-full px-4 py-2 text-footnote font-medium shadow-lg"
    >
      <ArrowLeft className="size-4" />
      Torna ai blocchi
    </Link>
  );
}
