"use client";

import { useState } from "react";
import { DocsShell } from "@/components/docs/docs-shell";
import { DocTitle } from "@/components/docs/prose";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { componentGroups, type ComponentInfo } from "@/lib/component-list";

const sections = componentGroups.map((group) => ({ id: `group-${group.title.toLowerCase()}`, title: group.title }));

function matches(item: ComponentInfo, query: string): boolean {
  return `${item.title} ${item.name} ${item.text}`.toLowerCase().includes(query);
}

function ComponentRow({ item }: { item: ComponentInfo }) {
  const body = (
    <>
      <span className="text-body font-semibold">{item.title}</span>
      <span className="text-body-sm text-muted-foreground">{item.text}</span>
    </>
  );
  const layout = "grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-baseline";
  return (
    <li className="border-t border-border">
      {item.name === "button" ? (
        <a href="#button" className={`${layout} outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 [&>span:first-child]:underline [&>span:first-child]:underline-offset-4`}>
          {body}
        </a>
      ) : (
        <div className={layout}>{body}</div>
      )}
    </li>
  );
}

export function ComponentIndex() {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const groups = componentGroups.map((group) => ({ ...group, items: group.items.filter((item) => matches(item, needle)) })).filter((group) => group.items.length > 0);
  return (
    <DocsShell route="components" sections={needle ? [] : sections}>
      <DocTitle title="Components">Single pieces to drop into a screen. Find one by its name or by what it does.</DocTitle>
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Menu, date, upload" aria-label="Find a component" className="mt-8 h-11" />
      {groups.map((group) => (
        <section key={group.title} id={`group-${group.title.toLowerCase()}`} aria-label={group.title} className="mt-10 scroll-mt-20">
          <h2 className="text-title">{group.title}</h2>
          <p className="mb-3 text-body-sm text-muted-foreground">{group.text}</p>
          <ul className="border-b border-border">
            {group.items.map((item) => (
              <ComponentRow key={item.name} item={item} />
            ))}
          </ul>
        </section>
      ))}
      {groups.length === 0 && (
        <Empty className="mt-10">
          <EmptyHeader>
            <EmptyTitle>No component for &ldquo;{query}&rdquo;</EmptyTitle>
            <EmptyDescription>It may be a block or an effect. Try a shorter word.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" onClick={() => setQuery("")}>
              Show all components
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </DocsShell>
  );
}
