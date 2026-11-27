"use client";

import { Fragment, useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Source } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/fenix-ui/ui/hover-card";

type Block = { kind: "p"; text: string } | { kind: "h"; text: string } | { kind: "ul"; items: Array<string> } | { kind: "ol"; items: Array<string> } | { kind: "code"; lang: string; code: string; open: boolean };

function parse(source: string): Array<Block> {
  const lines = source.split("\n");
  const blocks: Array<Block> = [];
  let paragraph: Array<string> = [];
  const flush = () => {
    if (paragraph.length) blocks.push({ kind: "p", text: paragraph.join("\n") });
    paragraph = [];
  };
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? "";
    const fence = line.match(/^```(\w*)/);
    if (fence) {
      flush();
      const code: Array<string> = [];
      index += 1;
      while (index < lines.length && !(lines[index] ?? "").startsWith("```")) {
        code.push(lines[index] ?? "");
        index += 1;
      }
      blocks.push({ kind: "code", lang: fence[1] ?? "", code: code.join("\n"), open: index >= lines.length });
      continue;
    }
    const heading = line.match(/^#{1,3}\s+(.*)/);
    if (heading) {
      flush();
      blocks.push({ kind: "h", text: heading[1] ?? "" });
      continue;
    }
    const bullet = line.match(/^[-*]\s+(.*)/);
    const ordered = line.match(/^\d+\.\s+(.*)/);
    if (bullet || ordered) {
      flush();
      const kind = bullet ? "ul" : "ol";
      const last = blocks[blocks.length - 1];
      const item = (bullet ?? ordered)?.[1] ?? "";
      if (last && (last.kind === "ul" || last.kind === "ol") && last.kind === kind) last.items.push(item);
      else blocks.push(kind === "ul" ? { kind: "ul", items: [item] } : { kind: "ol", items: [item] });
      continue;
    }
    if (line.trim() === "") flush();
    else paragraph.push(line);
  }
  flush();
  return blocks;
}

function Citation({ source }: { source: Source }) {
  return (
    <HoverCard>
      <HoverCardTrigger
        href={source.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Fonte ${source.id}: ${source.title}`}
        className="mx-0.5 inline-flex h-4.5 min-w-4.5 -translate-y-px items-center justify-center rounded-full bg-fenix-blue-3 px-1 align-middle text-[10px] font-semibold text-fenix-blue-11 no-underline transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        {source.id}
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <p className="text-caption text-muted-foreground">{source.domain}</p>
        <p className="mt-1 text-body-sm font-medium">{source.title}</p>
        <p className="mt-1 text-footnote text-muted-foreground">{source.snippet}</p>
      </HoverCardContent>
    </HoverCard>
  );
}

function inline(text: string, sources: ReadonlyArray<Source>): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[\d+\])/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={index} className="font-semibold">{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return <code key={index} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.9em]">{part.slice(1, -1)}</code>;
    const citation = part.match(/^\[(\d+)\]$/);
    const source = citation ? sources.find((item) => item.id === Number(citation[1])) : undefined;
    if (source) return <Citation key={index} source={source} />;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-fenix-gray-2">
      <div className="flex items-center justify-between border-b border-border px-4 py-1.5 text-caption text-muted-foreground">
        <span className="font-mono">{lang || "testo"}</span>
        <button type="button" onClick={() => void copy()} className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 transition-colors hover:bg-accent hover:text-foreground">
          {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
          {copied ? "Copiato" : "Copia"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-footnote leading-relaxed">
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}

type MessageContentProps = {
  text: string;
  sources?: ReadonlyArray<Source>;
  streaming?: boolean;
  className?: string;
};

function MessageContent({ text, sources = [], streaming = false, className }: MessageContentProps) {
  const blocks = parse(text);
  const caret = streaming ? <span aria-hidden="true" className="ml-0.5 inline-block h-[1.1em] w-1.5 translate-y-[0.2em] animate-pulse rounded-sm bg-foreground/70 motion-reduce:animate-none" /> : null;
  return (
    <div data-slot="message-content" className={cn("flex flex-col gap-3 text-body leading-relaxed", className)}>
      {blocks.map((block, index) => {
        const last = index === blocks.length - 1;
        if (block.kind === "code") return <CodeBlock key={index} lang={block.lang} code={block.code} />;
        if (block.kind === "h") return <h3 key={index} className="mt-1 text-title-sm">{inline(block.text, sources)}</h3>;
        if (block.kind === "ul" || block.kind === "ol") {
          const List = block.kind === "ul" ? "ul" : "ol";
          return (
            <List key={index} className={cn("flex flex-col gap-1.5 pl-5", block.kind === "ul" ? "list-disc" : "list-decimal")}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex} className="pl-1 marker:text-muted-foreground">
                  {inline(item, sources)}
                  {last && itemIndex === block.items.length - 1 && caret}
                </li>
              ))}
            </List>
          );
        }
        return (
          <p key={index} className="whitespace-pre-line">
            {inline(block.text, sources)}
            {last && caret}
          </p>
        );
      })}
      {blocks.length === 0 && caret}
    </div>
  );
}

export { MessageContent };
