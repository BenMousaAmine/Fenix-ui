"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";

type Snippet = { id: string; label: string; code: string };

type CodeSectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  points?: ReadonlyArray<{ title: string; text: string }>;
  snippets?: ReadonlyArray<Snippet>;
  className?: string;
};

const keywords = new Set(["import", "from", "const", "await", "new", "return", "export", "async", "function", "def", "print", "for", "in", "true", "false"]);

function highlight(code: string): ReactNode[] {
  const pattern = /("[^"]*"|'[^']*'|`[^`]*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][\w]*\b|[^\w\s]|\s+)/g;
  return Array.from(code.matchAll(pattern), (match, index) => {
    const token = match[0];
    let className = "";
    if (/^["'`]/.test(token)) className = "text-[oklch(0.8_0.14_150)]";
    else if (/^\d/.test(token)) className = "text-[oklch(0.8_0.13_60)]";
    else if (keywords.has(token)) className = "text-[oklch(0.75_0.15_300)]";
    else if (/^[A-Z]/.test(token)) className = "text-[oklch(0.82_0.12_220)]";
    else if (/^[^\w\s]$/.test(token)) className = "text-white/50";
    return (
      <span key={index} className={className}>
        {token}
      </span>
    );
  });
}

const defaultSnippets: ReadonlyArray<Snippet> = [
  {
    id: "ts",
    label: "TypeScript",
    code: `import { Fenix } from "@fenix/sdk";

const fenix = new Fenix({ apiKey: process.env.FENIX_KEY });

const order = await fenix.orders.create({
  customer: "cus_8f2k",
  items: [{ sku: "TSHIRT-M", quantity: 2 }],
  currency: "usd",
});`,
  },
  {
    id: "py",
    label: "Python",
    code: `from fenix import Fenix

fenix = Fenix(api_key="sk_test_...")

order = fenix.orders.create(
    customer="cus_8f2k",
    items=[{"sku": "TSHIRT-M", "quantity": 2}],
    currency="usd",
)`,
  },
  {
    id: "curl",
    label: "cURL",
    code: `curl https://api.fenix.dev/v1/orders \\
  -H "Authorization: Bearer $FENIX_KEY" \\
  -d customer="cus_8f2k" \\
  -d "items[0][sku]"="TSHIRT-M" \\
  -d "items[0][quantity]"=2`,
  },
];

function CodeSection({
  eyebrow = "API",
  title = "An API that reads like a sentence",
  description = "Typed SDKs for TypeScript and Python, clear errors and separate test environments.",
  points = [
    { title: "Idempotent", text: "Retry a request without creating duplicates." },
    { title: "Signed webhooks", text: "Every event arrives verifiable and in order." },
    { title: "Generous limits", text: "A thousand requests per second, even on the base plan." },
  ],
  snippets = defaultSnippets,
  className,
}: CodeSectionProps) {
  const [active, setActive] = useState(snippets[0]?.id ?? "");
  const [copied, setCopied] = useState(false);
  const current = snippets.find((snippet) => snippet.id === active) ?? snippets[0];

  const copy = async () => {
    if (!current) return;
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section data-slot="code-section" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-10">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} align="start" />
          <dl className="flex flex-col gap-5">
            {points.map((point) => (
              <div key={point.title} className="border-l-2 border-border pl-4">
                <dt className="text-body font-medium">{point.title}</dt>
                <dd className="text-body-sm text-muted-foreground">{point.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-fenix-black text-fenix-white shadow-2xl">
          <div className="flex items-center gap-1 border-b border-white/10 px-2">
            <div role="tablist" aria-label="Language" className="flex gap-1">
              {snippets.map((snippet) => (
                <button
                  key={snippet.id}
                  type="button"
                  role="tab"
                  aria-selected={snippet.id === current?.id}
                  onClick={() => setActive(snippet.id)}
                  className="border-b-2 border-transparent px-3 py-3 font-mono text-footnote text-white/55 outline-none transition-colors hover:text-white/85 aria-selected:border-fenix-blue-9 aria-selected:text-white focus-visible:text-white"
                >
                  {snippet.label}
                </button>
              ))}
            </div>
            <button type="button" onClick={copy} className="ml-auto flex items-center gap-1.5 rounded-md px-2 py-1 text-caption text-white/60 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-3 focus-visible:ring-white/30">
              {copied ? <Check className="size-3.5 text-fenix-green-9" /> : <Copy className="size-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre role="tabpanel" className="overflow-x-auto p-5 font-mono text-footnote leading-relaxed">
            <code>{current ? highlight(current.code) : null}</code>
          </pre>
        </div>
      </BlockContainer>
    </section>
  );
}

export { CodeSection };
