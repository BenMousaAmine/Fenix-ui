import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type FolderRevealProps = {
  label: string;
  items: ReadonlyArray<ReactNode>;
  className?: string;
  color?: string;
};

const spread = ["-rotate-12 group-hover/folder:-translate-x-10", "rotate-0", "rotate-12 group-hover/folder:translate-x-10"];

function FolderReveal({ label, items, className, color = "var(--primary)" }: FolderRevealProps) {
  return (
    <div data-slot="folder-reveal" tabIndex={0} aria-label={label} className={cn("group/folder relative flex h-48 w-60 items-end justify-center rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}>
      <div className="absolute bottom-6 left-1/2 h-28 w-52 -translate-x-1/2 rounded-xl rounded-tl-none" style={{ background: `color-mix(in oklch, ${color} 70%, black)` }}>
        <div className="absolute -top-4 left-0 h-5 w-20 rounded-t-lg" style={{ background: `color-mix(in oklch, ${color} 70%, black)` }} />
      </div>
      {items.slice(0, 3).map((item, index) => (
        <div
          key={index}
          className={cn(
            "absolute bottom-10 left-1/2 h-28 w-40 -translate-x-1/2 overflow-hidden rounded-lg border border-border bg-card p-2 text-caption shadow-sm transition-[translate,rotate] duration-[var(--fenix-duration-smooth)] ease-spring group-hover/folder:-translate-y-14 group-focus-visible/folder:-translate-y-14 motion-reduce:transition-none",
            spread[index],
          )}
          style={{ transitionDelay: `${index * 40}ms` }}
        >
          {item}
        </div>
      ))}
      <div
        className="relative h-24 w-52 origin-bottom rounded-xl shadow-lg transition-transform duration-[var(--fenix-duration-smooth)] ease-spring group-hover/folder:[transform:perspective(600px)_rotateX(-22deg)] group-focus-visible/folder:[transform:perspective(600px)_rotateX(-22deg)]"
        style={{ background: `linear-gradient(180deg, color-mix(in oklch, ${color} 90%, white), ${color})` }}
      >
        <span className="absolute bottom-3 left-4 text-footnote font-medium text-white">{label}</span>
      </div>
    </div>
  );
}

export { FolderReveal };
