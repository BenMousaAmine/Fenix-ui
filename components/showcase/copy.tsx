"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "@/registry/fenix-ui/ui/button";
import { siteToast } from "@/components/showcase/site-toast";

const shownFor = 1800;

function useCopy(text: string, note?: string) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), shownFor);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (note) siteToast.success("Copied", { description: note });
    } catch {
      siteToast.error("The browser blocked the copy", { description: "Select the text and copy it by hand." });
    }
  }

  return { copied, copy };
}

function CopyButton({ text, label, note, className, ...props }: { text: string; label: string; note?: string } & Omit<ButtonProps, "onClick" | "children">) {
  const { copied, copy } = useCopy(text, note);
  return (
    <Button onClick={copy} className={className} {...props}>
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </Button>
  );
}

function CopyIcon({ copied, onCopy }: { copied: boolean; onCopy: () => void }) {
  return (
    <button type="button" onClick={onCopy} aria-label={copied ? "Copied" : "Copy code"} className="flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50">
      {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
    </button>
  );
}

function CodeBlock({ code, label, className }: { code: string; label?: string; className?: string }) {
  const { copied, copy } = useCopy(code);
  return (
    <figure className={cn("min-w-0 overflow-hidden rounded-xl border border-border bg-muted text-foreground", !label && "flex items-start", className)}>
      {label && (
        <figcaption className="flex items-center justify-between border-b border-border pl-4 text-footnote text-muted-foreground">
          {label}
          <CopyIcon copied={copied} onCopy={copy} />
        </figcaption>
      )}
      <pre tabIndex={0} className={cn("min-w-0 flex-1 overflow-x-auto p-4 font-mono text-footnote leading-relaxed outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50", !label && "py-3")}>
        <code>{code}</code>
      </pre>
      {!label && <CopyIcon copied={copied} onCopy={copy} />}
    </figure>
  );
}

export { CodeBlock, CopyButton };
