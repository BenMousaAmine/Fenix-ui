"use client";

import { useId, useMemo, useState, type KeyboardEvent, type ReactNode } from "react";
import { CornerDownLeft, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";

export type GlassSpotlightItem = {
  id: string;
  title: string;
  subtitle?: string;
  group: string;
  icon: ReactNode;
  tile?: string;
};

type GlassSpotlightProps = {
  items: ReadonlyArray<GlassSpotlightItem>;
  onSelect?: (item: GlassSpotlightItem) => void;
  placeholder?: string;
  className?: string;
};

function GlassSpotlight({ items, onSelect, placeholder = "Spotlight Search", className }: GlassSpotlightProps) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return items;
    return items.filter((item) => `${item.title} ${item.subtitle ?? ""} ${item.group}`.toLowerCase().includes(term));
  }, [items, query]);

  const groups = useMemo(() => {
    const map = new Map<string, Array<{ item: GlassSpotlightItem; index: number }>>();
    results.forEach((item, index) => map.set(item.group, [...(map.get(item.group) ?? []), { item, index }]));
    return [...map.entries()];
  }, [results]);

  const current = Math.min(active, Math.max(results.length - 1, 0));
  const activeItem = results[current];

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!results.length) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((current + step + results.length) % results.length);
    } else if (event.key === "Enter" && activeItem) {
      event.preventDefault();
      onSelect?.(activeItem);
    } else if (event.key === "Escape" && query) {
      event.preventDefault();
      setQuery("");
      setActive(0);
    }
  };

  return (
    <GlassSurface radius={26} optics={{ thickness: 26, bevel: 22, frost: 5, tint: 0.24 }} className={cn("flex w-full max-w-xl flex-col overflow-hidden", className)}>
      <div className="flex h-14 items-center gap-3 px-4">
        <Search className="size-5 shrink-0 text-foreground/60" aria-hidden="true" />
        <input
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={`${id}-list`}
          aria-activedescendant={activeItem ? `${id}-${activeItem.id}` : undefined}
          aria-autocomplete="list"
          aria-label={placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-title-sm font-normal outline-none placeholder:text-foreground/45"
        />
        <kbd className="hidden shrink-0 rounded-md bg-white/30 px-1.5 py-0.5 font-mono text-caption text-foreground/60 ring-1 ring-white/30 sm:inline dark:bg-white/10 dark:ring-white/10">⌘ Space</kbd>
      </div>
      <div id={`${id}-list`} role="listbox" aria-label="Results" className="max-h-80 overflow-y-auto border-t border-white/25 p-2 dark:border-white/10">
        {groups.map(([group, entries]) => (
          <div key={group} role="group" aria-label={group} className="flex flex-col">
            <p className="px-2.5 pb-1 pt-2 text-caption font-semibold text-foreground/55" aria-hidden="true">
              {group}
            </p>
            {entries.map(({ item, index }) => {
              const selected = index === current;
              return (
                <div
                  key={item.id}
                  id={`${id}-${item.id}`}
                  role="option"
                  aria-selected={selected}
                  onMouseMove={() => setActive(index)}
                  onClick={() => onSelect?.(item)}
                  className={cn("flex cursor-default items-center gap-3 rounded-xl px-2.5 py-2", selected && "bg-primary text-primary-foreground")}
                >
                  <span aria-hidden="true" className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br shadow-sm [&_svg]:size-4.5", item.tile ?? "from-white to-fenix-gray-4 text-fenix-gray-11")}>
                    {item.icon}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-body-sm font-medium">{item.title}</span>
                    {item.subtitle && <span className={cn("truncate text-caption", selected ? "text-primary-foreground/80" : "text-foreground/60")}>{item.subtitle}</span>}
                  </span>
                  {selected && <CornerDownLeft className="size-4 shrink-0 opacity-80" aria-hidden="true" />}
                </div>
              );
            })}
          </div>
        ))}
        {!results.length && <p className="px-2.5 py-6 text-center text-body-sm text-foreground/60">No results for “{query}”</p>}
      </div>
    </GlassSurface>
  );
}

export { GlassSpotlight };
