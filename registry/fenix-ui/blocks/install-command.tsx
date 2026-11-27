"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";

type Manager = { id: string; label: string; command: string };

type InstallCommandProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  managers?: ReadonlyArray<Manager>;
  className?: string;
};

function InstallCommand({
  eyebrow = "Per sviluppatori",
  title = "Installa in trenta secondi",
  description = "Un comando e hai il client tipizzato, i componenti e la CLI.",
  managers = [
    { id: "npm", label: "npm", command: "npm install @fenix/sdk" },
    { id: "pnpm", label: "pnpm", command: "pnpm add @fenix/sdk" },
    { id: "yarn", label: "yarn", command: "yarn add @fenix/sdk" },
    { id: "bun", label: "bun", command: "bun add @fenix/sdk" },
  ],
  className,
}: InstallCommandProps) {
  const [active, setActive] = useState(managers[0]?.id ?? "");
  const [copied, setCopied] = useState(false);
  const current = managers.find((manager) => manager.id === active) ?? managers[0];

  const copy = async () => {
    if (!current) return;
    try {
      await navigator.clipboard.writeText(current.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section data-slot="install-command" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mx-auto mt-12 max-w-xl overflow-hidden rounded-2xl border border-fenix-gray-12/10 bg-fenix-black text-fenix-white shadow-xl">
          <div role="tablist" aria-label="Gestore di pacchetti" className="flex items-center gap-1 border-b border-white/10 px-2 pt-2">
            <Terminal className="mx-2 size-4 text-white/50" aria-hidden="true" />
            {managers.map((manager) => (
              <button
                key={manager.id}
                type="button"
                role="tab"
                aria-selected={manager.id === current?.id}
                onClick={() => setActive(manager.id)}
                className="relative px-3 pb-2.5 pt-1.5 font-mono text-footnote text-white/55 outline-none transition-colors hover:text-white/85 aria-selected:text-white focus-visible:text-white"
              >
                {manager.label}
                {manager.id === current?.id && <motion.span layoutId="install-tab" transition={spring.snappy} className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-fenix-blue-9" />}
              </button>
            ))}
          </div>
          <div role="tabpanel" className="flex items-center gap-3 px-5 py-4">
            <span aria-hidden="true" className="font-mono text-body-sm text-fenix-blue-9">
              $
            </span>
            <code className="min-w-0 flex-1 truncate font-mono text-body-sm">{current?.command}</code>
            <button type="button" onClick={copy} aria-label={copied ? "Copiato" : "Copia il comando"} className="relative flex size-8 items-center justify-center rounded-md text-white/60 outline-none transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-3 focus-visible:ring-white/30">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={copied ? "done" : "copy"} initial={{ scale: 0.4, opacity: 0, filter: "blur(4px)" }} animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }} exit={{ scale: 0.4, opacity: 0, filter: "blur(4px)" }} transition={spring.snappy}>
                  {copied ? <Check className="size-4 text-fenix-green-9" /> : <Copy className="size-4" />}
                </motion.span>
              </AnimatePresence>
            </button>
            <span role="status" className="sr-only">
              {copied ? "Comando copiato" : ""}
            </span>
          </div>
        </div>
      </BlockContainer>
    </section>
  );
}

export { InstallCommand };
