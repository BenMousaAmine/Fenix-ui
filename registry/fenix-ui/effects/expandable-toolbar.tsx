"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToolbarTool = {
  id: string;
  label: string;
  icon: ReactNode;
  panel?: ReactNode;
  onSelect?: () => void;
};

type ExpandableToolbarProps = {
  tools: ReadonlyArray<ToolbarTool>;
  label?: string;
  className?: string;
};

const morph = { type: "spring", stiffness: 400, damping: 34, mass: 0.85 } as const;

function ExpandableToolbar({ tools, label = "Strumenti", className }: ExpandableToolbarProps) {
  const [active, setActive] = useState<string | null>(null);
  const [focused, setFocused] = useState(0);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const reduce = useReducedMotion();
  const tool = tools.find((entry) => entry.id === active);

  const close = () => {
    const index = tools.findIndex((entry) => entry.id === active);
    setActive(null);
    window.requestAnimationFrame(() => buttons.current[Math.max(0, index)]?.focus());
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && active) {
      event.preventDefault();
      close();
      return;
    }
    if (active) return;
    const last = tools.length - 1;
    const next = event.key === "ArrowRight" ? Math.min(last, focused + 1) : event.key === "ArrowLeft" ? Math.max(0, focused - 1) : null;
    if (next === null) return;
    event.preventDefault();
    setFocused(next);
    buttons.current[next]?.focus();
  };

  return (
    <MotionConfig transition={reduce ? { duration: 0 } : morph}>
      <motion.div
        layout
        role="toolbar"
        aria-label={label}
        onKeyDown={onKeyDown}
        data-material="frosted-thick"
        className={cn("inline-flex flex-col overflow-hidden p-1.5 shadow-lg", className)}
        style={{ borderRadius: 20 }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {tool?.panel ? (
            <motion.div key={`panel-${tool.id}`} layout initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(4px)" }} className="flex w-[min(20rem,80vw)] flex-col gap-2 p-1.5">
              <div className="flex items-center gap-2">
                <button type="button" onClick={close} aria-label="Torna agli strumenti" className="flex size-8 items-center justify-center rounded-xl outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50">
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <span className="text-body-sm font-medium">{tool.label}</span>
              </div>
              {tool.panel}
            </motion.div>
          ) : (
            <motion.div key="tools" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1">
              {tools.map((entry, index) => (
                <button
                  key={entry.id}
                  ref={(node) => {
                    buttons.current[index] = node;
                  }}
                  type="button"
                  aria-label={entry.label}
                  tabIndex={index === focused ? 0 : -1}
                  onFocus={() => setFocused(index)}
                  onClick={() => {
                    if (entry.panel) setActive(entry.id);
                    entry.onSelect?.();
                  }}
                  className="fenix-press flex size-9 items-center justify-center rounded-xl text-foreground/80 outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-4.5"
                >
                  {entry.icon}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </MotionConfig>
  );
}

export { ExpandableToolbar };
