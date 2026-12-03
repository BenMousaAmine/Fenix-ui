import { ChevronsUpDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/fenix-ui/ui/collapsible";

const repositories = ["fenix/ui", "fenix/docs", "fenix/registry", "fenix/templates"];

export default function CollapsibleDemo() {
  return (
    <Collapsible className="flex w-full max-w-xs flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <span className="text-body-sm font-medium">4 repositories</span>
        <CollapsibleTrigger className="flex size-8 items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50" aria-label="Show all repositories">
          <ChevronsUpDown className="size-4" />
        </CollapsibleTrigger>
      </div>
      <div className="rounded-lg border border-border px-3 py-2 font-mono text-footnote">{repositories[0]}</div>
      <CollapsibleContent className="flex flex-col gap-2">
        {repositories.slice(1).map((repository) => (
          <div key={repository} className="rounded-lg border border-border px-3 py-2 font-mono text-footnote">
            {repository}
          </div>
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}
