import { ScrollArea } from "@/registry/fenix-ui/ui/scroll-area";

const releases = Array.from({ length: 30 }, (_, index) => `v0.${30 - index}.0 · November ${30 - index}`);

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-56 w-full max-w-xs rounded-2xl border border-border bg-card">
      <div className="p-4">
        <p className="mb-3 text-body-sm font-medium">Releases</p>
        <ul className="flex flex-col">
          {releases.map((release) => (
            <li key={release} className="border-b border-border py-2 font-mono text-footnote text-muted-foreground last:border-0">
              {release}
            </li>
          ))}
        </ul>
      </div>
    </ScrollArea>
  );
}
