"use client";

import { useEffect, useRef, useState } from "react";

type SectionNavProps = {
  sections: ReadonlyArray<{ id: string; label: string }>;
};

export function SectionNav({ sections }: SectionNavProps) {
  const [active, setActive] = useState<string | null>(null);
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= 160) current = section.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  useEffect(() => {
    const container = row.current;
    const chip = active ? container?.querySelector<HTMLElement>(`[data-section="${active}"]`) : null;
    if (!container || !chip) return;
    const left = chip.offsetLeft - container.clientWidth / 2 + chip.offsetWidth / 2;
    container.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="On this page" className="border-t border-border/60">
      <div ref={row} className="mx-auto flex max-w-content gap-1 overflow-x-auto px-[var(--fenix-gutter)] py-1.5 [scrollbar-width:none]">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            data-section={section.id}
            aria-current={active === section.id ? "location" : undefined}
            className="whitespace-nowrap rounded-full px-3 py-1 text-footnote text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground aria-[current=location]:bg-accent aria-[current=location]:text-foreground"
          >
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
