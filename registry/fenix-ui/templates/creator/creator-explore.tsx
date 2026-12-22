"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { MediaGallery } from "@/registry/fenix-ui/blocks/media-gallery";
import { gallery } from "@/registry/fenix-ui/blocks/social-demo-data";

const tags: Record<string, RegExp> = {
  All: /./,
  Mountains: /peaks|glacier|ridgeline|mountain/i,
  Water: /lake|fog/i,
  Nature: /woods|meadow|valley/i,
};

export default function CreatorExplore() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");
  const items = gallery.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()) && (tags[tag] ?? /./).test(item.label));
  return (
    <div className="flex flex-col gap-4 px-4 py-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search photos, people and tags" aria-label="Search" className="h-11 w-full rounded-full border border-input bg-card pl-11 pr-4 text-body-sm pointer-coarse:text-body outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40" />
      </div>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]" role="group" aria-label="Tags">
        {Object.keys(tags).map((item) => (
          <button key={item} type="button" aria-pressed={tag === item} onClick={() => setTag(item)} className="shrink-0 rounded-full border border-border px-4 py-1.5 text-footnote transition-colors aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background">
            {item}
          </button>
        ))}
      </div>
      {items.length ? <MediaGallery key={`${tag}-${query}`} items={items} /> : <p className="py-16 text-center text-body-sm text-muted-foreground">No results.</p>}
    </div>
  );
}
