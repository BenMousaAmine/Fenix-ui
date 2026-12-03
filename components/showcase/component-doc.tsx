"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DocPart } from "@/components/docs/types";
import type { CodeLines } from "@/components/showcase/example-source";
import { paintWallpaper, type GlassWallpaper } from "@/registry/fenix-ui/effects/glass-scene";
import { useDarkTheme } from "@/registry/fenix-ui/hooks/use-glass-filter";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type Backdrop = "plain" | GlassWallpaper;

const backdrops: ReadonlyArray<{ value: Backdrop; label: string; swatch: CSSProperties }> = [
  { value: "plain", label: "Plain", swatch: { background: "var(--color-card)" } },
  { value: "aurora", label: "Aurora", swatch: { background: "linear-gradient(135deg, #2dd4bf, #6366f1 55%, #a855f7)" } },
  { value: "lines", label: "Lines", swatch: { background: "repeating-linear-gradient(-26deg, #2b6bff 0 3px, #f4f1ea 3px 6px, #ff6b3d 6px 9px, #f4f1ea 9px 12px, #18b48a 12px 15px, #f4f1ea 15px 18px)" } },
  { value: "type", label: "Words", swatch: { background: "radial-gradient(circle at 35% 35%, #0c0f17 0 28%, #f6f4ef 30%)" } },
  { value: "dusk", label: "Dusk", swatch: { background: "linear-gradient(160deg, #ff9a62, #c2459a 55%, #3b2a7a)" } },
];

function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };
  return { copied, copy };
}

export function CopyButton({ text, label, className }: { text: string; label: string; className?: string }) {
  const { copied, copy } = useCopy(text);
  return (
    <button
      type="button"
      onClick={() => void copy()}
      aria-label={copied ? "Copied" : label}
      className={cn("inline-flex size-8 items-center justify-center rounded-lg text-white/60 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-3 focus-visible:ring-ring/50", className)}
    >
      {copied ? <Check className="size-4 text-fenix-green-9" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
    </button>
  );
}

export function CodeLinesView({ lines, className }: { lines: CodeLines; className?: string }) {
  return (
    <pre className={cn("overflow-auto p-4 font-mono text-caption leading-relaxed text-[#e6edf3]", className)}>
      <code>
        {lines.map((line, index) => (
          <span key={index}>
            {line.map((token, tokenIndex) => (
              <span key={tokenIndex} style={token.color ? { color: token.color } : undefined}>
                {token.content}
              </span>
            ))}
            {"\n"}
          </span>
        ))}
      </code>
    </pre>
  );
}

export function CodeBlock({ code, lines }: { code: string; lines: CodeLines }) {
  return (
    <figure className="relative min-w-0 overflow-hidden rounded-2xl bg-fenix-gray-12 dark:bg-black">
      <CodeLinesView lines={lines} className="pr-14" />
      <div className="absolute top-2 right-0 rounded-l-lg bg-fenix-gray-12 pr-2 dark:bg-black">
        <CopyButton text={code} label="Copy code" />
      </div>
    </figure>
  );
}

function BackdropCanvas({ kind }: { kind: GlassWallpaper }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const dark = useDarkTheme();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const context = canvas.getContext("2d");
      if (!context) return;
      context.scale(dpr, dpr);
      paintWallpaper(context, width, height, kind, dark);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [kind, dark]);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 -z-10 size-full" />;
}

function BackdropPicker({ value, onChange }: { value: Backdrop; onChange: (value: Backdrop) => void }) {
  return (
    <div role="group" aria-label="Background" className="flex items-center gap-1.5">
      {backdrops.map((backdrop) => (
        <button
          key={backdrop.value}
          type="button"
          aria-label={backdrop.label}
          aria-pressed={value === backdrop.value}
          title={backdrop.label}
          onClick={() => onChange(backdrop.value)}
          style={backdrop.swatch}
          className="size-4 rounded-full border border-border outline-none ring-offset-2 ring-offset-card transition-shadow aria-pressed:ring-2 aria-pressed:ring-foreground/70 focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      ))}
    </div>
  );
}

type ExampleFrameProps = {
  code: string;
  lines: CodeLines;
  backdrop?: GlassWallpaper;
  large?: boolean;
  children: ReactNode;
};

export function ExampleFrame({ code, lines, backdrop: initialBackdrop, large = false, children }: ExampleFrameProps) {
  const [view, setView] = useState<"preview" | "code">("preview");
  const [backdrop, setBackdrop] = useState<Backdrop>(initialBackdrop ?? "plain");
  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-border bg-card">
      <div className="flex min-h-12 items-center justify-between gap-3 border-b border-border px-2.5 py-2">
        <SegmentedControl aria-label="View" size="sm" value={view} onValueChange={setView}>
          <SegmentedControlItem value="preview">Preview</SegmentedControlItem>
          <SegmentedControlItem value="code">Code</SegmentedControlItem>
        </SegmentedControl>
        {view === "preview" ? <BackdropPicker value={backdrop} onChange={setBackdrop} /> : <CopyButton text={code} label="Copy code" className="text-muted-foreground hover:bg-accent hover:text-foreground" />}
      </div>
      <div
        hidden={view !== "preview"}
        className={cn(
          "relative isolate overflow-hidden",
          backdrop === "plain" && "bg-[radial-gradient(circle,var(--color-border)_1px,transparent_1px)] [background-size:18px_18px]",
        )}
      >
        {backdrop !== "plain" && <BackdropCanvas kind={backdrop} />}
        <div className={cn("flex w-full flex-wrap items-center justify-center gap-4 p-6 sm:p-10", large ? "min-h-80" : "min-h-56")}>{children}</div>
      </div>
      <div hidden={view !== "code"} className="bg-fenix-gray-12 dark:bg-black">
        <CodeLinesView lines={lines} className="max-h-[32rem]" />
      </div>
    </div>
  );
}

export function PropsTable({ part, heading }: { part: DocPart; heading: boolean }) {
  const rest = part.rest;
  return (
    <div data-part={part.name} className="flex min-w-0 flex-col gap-3">
      {heading && (
        <div>
          <h3 className="font-mono text-body font-medium">{part.name}</h3>
          {part.description && <p className="mt-1 text-body-sm text-muted-foreground">{part.description}</p>}
        </div>
      )}
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[34rem] border-collapse text-left">
          <thead>
            <tr className="text-caption text-muted-foreground">
              <th scope="col" className="w-[45%] px-4 py-2.5 font-medium">
                Prop
              </th>
              <th scope="col" className="px-4 py-2.5 font-medium">
                Type
              </th>
              <th scope="col" className="px-4 py-2.5 font-medium">
                Default
              </th>
            </tr>
          </thead>
          <tbody>
            {part.props.map((prop) => (
              <tr key={prop.name} data-prop={prop.name} className="border-t border-border align-top">
                <td className="px-4 py-3">
                  <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-caption text-foreground">{prop.name}</code>
                  <p className="mt-1.5 text-footnote text-muted-foreground">{prop.description}</p>
                </td>
                <td className="px-4 py-3 font-mono text-caption text-muted-foreground">{prop.type}</td>
                <td className="px-4 py-3 font-mono text-caption">{prop.default ? <code className="rounded-md bg-muted px-1.5 py-0.5">{prop.default}</code> : <span className="text-muted-foreground">—</span>}</td>
              </tr>
            ))}
            {rest && (
              <tr data-rest-source={rest.source} data-rest-keys={rest.keys?.join(" ")} className="border-t border-border align-top">
                <td colSpan={3} className="px-4 py-3">
                  <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-caption text-foreground">...props</code>
                  <p className="mt-1.5 text-footnote text-muted-foreground">
                    Everything else goes to{" "}
                    {rest.href ? (
                      <a href={rest.href} target="_blank" rel="noreferrer" className="font-medium text-foreground underline underline-offset-4">
                        {rest.label}
                      </a>
                    ) : (
                      <span className="font-medium text-foreground">{rest.label}</span>
                    )}
                    , including className, style and ref.
                  </p>
                  {rest.keys && rest.keys.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Most used">
                      {rest.keys.map((key) => (
                        <li key={key}>
                          <code className="rounded-md border border-border px-1.5 py-0.5 font-mono text-caption text-muted-foreground">{key}</code>
                        </li>
                      ))}
                    </ul>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
