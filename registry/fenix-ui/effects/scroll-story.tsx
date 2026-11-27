"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";

type Step = {
  id: string;
  title: string;
  text: string;
  media: ReactNode;
};

type ScrollStoryProps = {
  steps: ReadonlyArray<Step>;
  className?: string;
};

function ScrollStory({ steps, className }: ScrollStoryProps) {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((element) => element && observer.observe(element));
    return () => observer.disconnect();
  }, [steps.length]);

  const current = steps[active];

  return (
    <div data-slot="scroll-story" className={cn("grid grid-cols-1 gap-10 md:grid-cols-2", className)}>
      <div className="flex flex-col">
        {steps.map((step, index) => (
          <div
            key={step.id}
            ref={(element) => {
              refs.current[index] = element;
            }}
            data-index={index}
            className="flex min-h-[70vh] flex-col justify-center gap-2 transition-opacity duration-[var(--fenix-duration-smooth)]"
            style={{ opacity: index === active ? 1 : 0.35 }}
          >
            <span className="font-mono text-caption text-primary">0{index + 1}</span>
            <h3 className="text-title-lg">{step.title}</h3>
            <p className="max-w-prose text-body text-muted-foreground">{step.text}</p>
            <div className="mt-6 md:hidden">{step.media}</div>
          </div>
        ))}
      </div>
      <div className="relative hidden md:block">
        <div className="sticky top-[20vh] h-[60vh] overflow-hidden rounded-3xl border border-border bg-card">
          <AnimatePresence mode="wait" initial={false}>
            {current && (
              <motion.div key={current.id} className="absolute inset-0" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={spring.smooth}>
                {current.media}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export { ScrollStory };
