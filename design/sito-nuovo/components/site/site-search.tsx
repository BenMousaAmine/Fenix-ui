"use client";

import { useEffect, useState } from "react";
import { BookOpen, Box, Search } from "lucide-react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";
import { docsPages } from "@/components/docs/docs-pages";
import { componentGroups } from "@/lib/component-list";
import { goTo, type Route } from "@/lib/routes";

const components = componentGroups.flatMap((group) => group.items);

export function SiteSearch() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function select(route: Route) {
    setOpen(false);
    goTo(route);
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="flex h-9 items-center gap-2 rounded-lg px-2.5 text-body-sm text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
        <Search className="size-4" aria-hidden="true" />
        <span className="max-sm:sr-only">Search</span>
        <Kbd className="max-md:hidden">⌘K</Kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search Fenix UI" description="Find a component or a page of the docs">
        <CommandInput placeholder="Date picker, theming, dialog" />
        <CommandList>
          <CommandEmpty>Nothing with that name. Try what it does, such as &ldquo;menu&rdquo;.</CommandEmpty>
          <CommandGroup heading="Components">
            {components.map((item) => (
              <CommandItem key={item.name} value={`${item.title} ${item.name}`} keywords={[item.text]} onSelect={() => select(item.name === "button" ? "button" : "components")}>
                <Box aria-hidden="true" />
                {item.title}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Docs">
            {docsPages.map((page) => (
              <CommandItem key={page.route} value={page.title} onSelect={() => select(page.route)}>
                <BookOpen aria-hidden="true" />
                {page.title}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
