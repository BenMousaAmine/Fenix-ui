"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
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
    <button type="button" onClick={() => void copy()} className="mt-auto inline-flex min-w-0 max-w-full items-center gap-2 self-start rounded-lg bg-muted px-3 py-1.5 font-mono text-caption text-muted-foreground transition-colors hover:text-foreground">
      <span className="truncate">{command}</span>
      {copied ? <Check className="size-3.5 shrink-0 text-success-text" aria-label="Copied" /> : <Copy className="size-3.5 shrink-0" aria-hidden="true" />}
    </button>
  );
}
