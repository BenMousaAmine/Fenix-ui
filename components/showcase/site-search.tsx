"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { defaultFilter } from "cmdk";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SearchEntry } from "@/components/showcase/search-index";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/registry/fenix-ui/ui/command";
import { Kbd } from "@/registry/fenix-ui/ui/kbd";

const groups = ["Pages", "Components", "Blocks", "Templates", "Effects", "Pieces", "Setup"] as const;

let cache: Promise<ReadonlyArray<SearchEntry>> | null = null;

function loadIndex() {
  cache ??= fetch("/search-index.json")
    .then((response) => (response.ok ? (response.json() as Promise<ReadonlyArray<SearchEntry>>) : []))
    .catch(() => {
      cache = null;
      return [];
    });
  return cache;
}

export function SiteSearch({ className }: { className?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<ReadonlyArray<SearchEntry>>([]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open || entries.length) return;
    let alive = true;
    void loadIndex().then((index) => {
      if (alive) setEntries(index);
    });
    return () => {
      alive = false;
    };
  }, [open, entries.length]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        onPointerEnter={() => void loadIndex()}
        aria-label="Search the library"
        className={cn("inline-flex h-8 items-center gap-2 rounded-full border border-border bg-card px-3 text-footnote text-muted-foreground shadow-xs outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      >
        <Search className="size-3.5" aria-hidden="true" />
        <span className="hidden xl:inline">Search</span>
        <Kbd className="hidden xl:inline-flex">⌘K</Kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search Fenix UI" description="Search components, blocks, templates, effects and docs">
        <SearchResults entries={entries} onSelect={go} />
      </CommandDialog>
    </>
  );
}

function valueOf(entry: SearchEntry) {
  return `${entry.title} ${entry.group} ${entry.href}`;
}

function SearchResults({ entries, onSelect }: { entries: ReadonlyArray<SearchEntry>; onSelect: (href: string) => void }) {
  const [query, setQuery] = useState("");

  const grouped = useMemo(() => {
    const all = groups.map((group) => ({ group, items: entries.filter((entry) => entry.group === group) })).filter(({ items }) => items.length);
    if (!query.trim()) return all;
    const best = (items: ReadonlyArray<SearchEntry>) => Math.max(...items.map((entry) => defaultFilter(valueOf(entry), query, [...entry.keywords])));
    return all.map((item) => ({ ...item, score: best(item.items) })).sort((a, b) => b.score - a.score);
  }, [entries, query]);

  return (
    <>
      <CommandInput value={query} onValueChange={setQuery} placeholder="Search components, blocks, templates…" />
      <CommandList className="max-h-[min(28rem,60dvh)]">
        <CommandEmpty>{entries.length ? "No results." : "Loading…"}</CommandEmpty>
        {grouped.map(({ group, items }) => (
          <CommandGroup key={group} heading={group}>
            {items.map((entry) => (
              <CommandItem key={`${entry.group}-${entry.href}-${entry.title}`} value={valueOf(entry)} keywords={[...entry.keywords]} onSelect={() => onSelect(entry.href)}>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate font-medium">{entry.title}</span>
                  <span className="truncate text-caption text-muted-foreground">{entry.subtitle}</span>
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </>
  );
}
