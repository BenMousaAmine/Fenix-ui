"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Code2, Copy, Eye, RotateCw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { MessageContent } from "@/registry/fenix-ui/blocks/message-content";
import { PromptInput } from "@/registry/fenix-ui/blocks/prompt-input";
import { useIsMobile } from "@/registry/fenix-ui/hooks/use-mobile";
import { useTextStream } from "@/registry/fenix-ui/hooks/use-text-stream";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/registry/fenix-ui/ui/resizable";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";

type Version = { id: string; label: string; hue: number; dark: boolean; title: string; cta: string; reply: string };

const variants: ReadonlyArray<Omit<Version, "id" | "label">> = [
  { hue: 262, dark: false, title: "Your next trip starts here", cta: "Explore destinations", reply: "Here's a first version of the card: a large title, a subtitle and a primary button." },
  { hue: 262, dark: true, title: "Your next trip starts here", cta: "Explore destinations", reply: "Done: I switched to a **dark background** and increased the text contrast." },
  { hue: 150, dark: true, title: "Pack light, come back with stories", cta: "Book now", reply: "I changed the color to **green** and made the title more evocative." },
  { hue: 30, dark: false, title: "Pack light, come back with stories", cta: "Book now", reply: "A warm version, with **orange** tones and a light background." },
];

function code(version: Version): string {
  return `export function Promo() {\n  return (\n    <section className="rounded-3xl p-10 ${version.dark ? "bg-zinc-950 text-white" : "bg-white text-zinc-900"}">\n      <p className="text-sm uppercase tracking-widest">Summer 2027</p>\n      <h1 className="mt-3 text-4xl font-semibold">${version.title}</h1>\n      <button className="mt-6 rounded-full px-5 py-2.5" style={{ background: "oklch(0.6 0.18 ${version.hue})" }}>\n        ${version.cta}\n      </button>\n    </section>\n  );\n}`;
}

function Preview({ version }: { version: Version }) {
  return (
    <div className="flex size-full items-center justify-center bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:16px_16px] p-6">
      <motion.section key={version.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={spring.smooth} className={cn("w-full max-w-md rounded-3xl p-8 shadow-xl", version.dark ? "bg-[oklch(0.18_0.01_260)] text-white" : "bg-white text-[oklch(0.2_0.01_260)]")}>
        <p className="text-caption font-semibold uppercase tracking-widest" style={{ color: `oklch(${version.dark ? 0.78 : 0.55} 0.16 ${version.hue})` }}>
          Summer 2027
        </p>
        <h3 className="mt-3 text-title-lg text-balance">{version.title}</h3>
        <p className={cn("mt-2 text-body-sm", version.dark ? "text-white/70" : "text-black/60")}>Flights, stays and experiences in one place, with real human support.</p>
        <span className="mt-6 inline-flex rounded-full px-5 py-2.5 text-body-sm font-medium text-white" style={{ background: `oklch(0.6 0.18 ${version.hue})` }}>
          {version.cta}
        </span>
      </motion.section>
    </div>
  );
}

type Turn = { role: "user" | "assistant"; text: string };

function ArtifactWorkspace({ className }: { className?: string }) {
  const mobile = useIsMobile();
  const stream = useTextStream();
  const [versions, setVersions] = useState<Array<Version>>(() => [{ id: "v1", label: "Version 1", ...(variants[0] as Omit<Version, "id" | "label">) }]);
  const [current, setCurrent] = useState("v1");
  const [turns, setTurns] = useState<Array<Turn>>([
    { role: "user", text: "Create a promo card for a travel agency" },
    { role: "assistant", text: variants[0]?.reply ?? "" },
  ]);
  const [view, setView] = useState<"preview" | "code">("preview");
  const [pane, setPane] = useState<"chat" | "preview">("chat");
  const [copied, setCopied] = useState(false);
  const [building, setBuilding] = useState(false);
  const version = versions.find((item) => item.id === current) ?? versions[versions.length - 1];

  const send = (text: string) => {
    const variant = variants[versions.length % variants.length] ?? variants[0];
    if (!variant) return;
    setTurns((list) => [...list, { role: "user", text }]);
    setBuilding(true);
    stream.start(variant.reply, {
      onDone: (reply) => {
        const id = `v${versions.length + 1}`;
        setVersions((list) => [...list, { id, label: `Version ${list.length + 1}`, ...variant }]);
        setCurrent(id);
        setTurns((list) => [...list, { role: "assistant", text: reply }]);
        setBuilding(false);
        if (mobile) setPane("preview");
      },
    });
  };

  const copy = async () => {
    if (!version) return;
    try {
      await navigator.clipboard.writeText(code(version));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const chat = (
    <div className="flex h-full min-h-0 flex-col">
      <ol className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4" aria-live="polite">
        {turns.map((turn, index) => (
          <li key={index} className={cn(turn.role === "user" ? "self-end rounded-2xl rounded-br-md bg-fenix-blue-3 px-3.5 py-2 text-body-sm text-fenix-blue-12" : "flex gap-2.5")}>
            {turn.role === "user" ? (
              turn.text
            ) : (
              <>
                <Sparkles className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                <MessageContent text={turn.text} className="text-body-sm" />
              </>
            )}
          </li>
        ))}
        {building && (
          <li className="flex gap-2.5">
            <Sparkles className="mt-1 size-4 shrink-0 text-primary motion-safe:animate-pulse" aria-hidden="true" />
            <MessageContent text={stream.text} streaming className="text-body-sm" />
          </li>
        )}
      </ol>
      <div className="p-3">
        <PromptInput onSubmit={(text) => send(text)} onStop={() => stream.stop()} generating={building} placeholder="Ask for a change, e.g. “make it dark”" />
      </div>
    </div>
  );

  const preview = version && (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2">
        <SegmentedControl value={view} onValueChange={setView} size="sm" aria-label="View">
          <SegmentedControlItem value="preview">
            <Eye className="size-3.5" aria-hidden="true" />
            Preview
          </SegmentedControlItem>
          <SegmentedControlItem value="code">
            <Code2 className="size-3.5" aria-hidden="true" />
            Code
          </SegmentedControlItem>
        </SegmentedControl>
        <Select items={versions.map((item) => ({ value: item.id, label: item.label }))} value={version.id} onValueChange={(value) => setCurrent(String(value))}>
          <SelectTrigger size="sm" aria-label="Version" className="ml-auto w-36 min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {versions.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <button type="button" aria-label={copied ? "Copied" : "Copy code"} onClick={() => void copy()} className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground">
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </button>
      </div>
      <div className="relative min-h-0 flex-1 overflow-auto">
        <AnimatePresence>
          {building && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-10 flex items-center justify-center bg-background/60 backdrop-blur-sm">
              <span className="flex items-center gap-2 text-footnote font-medium">
                <RotateCw className="size-4 motion-safe:animate-spin" aria-hidden="true" />
                Updating the preview…
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        {view === "preview" ? <Preview version={version} /> : <pre className="p-4 font-mono text-footnote leading-relaxed">{code(version)}</pre>}
      </div>
    </div>
  );

  return (
    <section data-slot="artifact-workspace" aria-label="Workspace with preview" className={cn("h-[min(40rem,85vh)] overflow-hidden rounded-3xl border border-border bg-background", className)}>
      {mobile ? (
        <div className="flex h-full flex-col">
          <div className="border-b border-border p-2">
            <SegmentedControl value={pane} onValueChange={setPane} size="sm" aria-label="Panel" className="w-full">
              <SegmentedControlItem value="chat">Chat</SegmentedControlItem>
              <SegmentedControlItem value="preview">Preview</SegmentedControlItem>
            </SegmentedControl>
          </div>
          <div className="min-h-0 flex-1">{pane === "chat" ? chat : preview}</div>
        </div>
      ) : (
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize="40" minSize="28" maxSize="60">
            {chat}
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel minSize="35">{preview}</ResizablePanel>
        </ResizablePanelGroup>
      )}
    </section>
  );
}

export { ArtifactWorkspace };
