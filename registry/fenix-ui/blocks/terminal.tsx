"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Check, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export type TerminalLine = { type: "command" | "output" | "success" | "error"; text: string };

const demo: ReadonlyArray<TerminalLine> = [
  { type: "command", text: "npx shadcn add @fenix-ui/glass-dock" },
  { type: "output", text: "Controllo il registro…" },
  { type: "output", text: "Installo motion, glass-surface, use-glass-filter" },
  { type: "success", text: "Creati 4 file in components/" },
  { type: "command", text: "npm run dev" },
  { type: "output", text: "▲ Next.js pronto su http://localhost:3000" },
  { type: "success", text: "Compilato in 412 ms" },
];

type TerminalProps = {
  lines?: ReadonlyArray<TerminalLine>;
  title?: string;
  speed?: number;
  className?: string;
};

function Terminal({ lines = demo, title = "zsh — fenix", speed = 28, className }: TerminalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    let line = 0;
    let character = 0;
    let timer = 0;
    const step = () => {
      const current = lines[line];
      if (!current) return;
      if (current.type === "command" && character < current.text.length) {
        character += 1;
        setShown(line);
        setTyped(character);
        timer = window.setTimeout(step, speed + Math.random() * speed);
        return;
      }
      line += 1;
      character = 0;
      setShown(line);
      setTyped(0);
      timer = window.setTimeout(step, current.type === "command" ? 380 : 260);
    };
    timer = window.setTimeout(step, 300);
    return () => window.clearTimeout(timer);
  }, [inView, reduce, lines, speed, run]);

  const finished = reduce || shown >= lines.length;
  const visible = reduce ? lines.length : shown + 1;

  return (
    <div ref={ref} data-slot="terminal" className={cn("overflow-hidden rounded-2xl bg-[#0d1117] text-[#e6edf3] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/10", className)}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto font-mono text-caption text-white/50">{title}</span>
        <button
          type="button"
          aria-label="Riproduci di nuovo"
          onClick={() => {
            setShown(0);
            setTyped(0);
            setRun((current) => current + 1);
          }}
          className={cn("rounded-md p-1 text-white/50 outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/40", !finished && "invisible")}
        >
          <RotateCcw className="size-3.5" />
        </button>
      </div>
      <pre className="min-h-56 overflow-x-auto p-4 font-mono text-footnote leading-relaxed" aria-label="Uscita del terminale">
        <span className="sr-only">{lines.map((line) => (line.type === "command" ? `$ ${line.text}` : line.text)).join("\n")}</span>
        <span aria-hidden="true">
          {lines.slice(0, visible).map((line, index) => {
            const partial = !reduce && index === shown && line.type === "command" && shown < lines.length;
            const text = partial ? line.text.slice(0, typed) : line.text;
            return (
              <span key={index} className="block">
                {line.type === "command" && <span className="text-[#7ee787]">❯ </span>}
                <span className={cn(line.type === "output" && "text-white/60", line.type === "success" && "text-[#7ee787]", line.type === "error" && "text-[#ff7b72]")}>
                  {line.type === "success" && <Check className="mr-1.5 inline size-3.5 -translate-y-px" />}
                  {text}
                </span>
                {partial && <span className="ml-px inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-white/80" />}
              </span>
            );
          })}
          {finished && (
            <span className="block">
              <span className="text-[#7ee787]">❯ </span>
              <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-white/80" />
            </span>
          )}
        </span>
      </pre>
    </div>
  );
}

export { Terminal };
