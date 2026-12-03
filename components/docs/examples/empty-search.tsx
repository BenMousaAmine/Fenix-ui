import { SearchX } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/registry/fenix-ui/ui/empty";

export default function EmptySearch() {
  return (
    <Empty className="max-w-md border-0">
      <EmptyHeader>
        <EmptyMedia className="bg-muted text-muted-foreground">
          <SearchX />
        </EmptyMedia>
        <EmptyTitle>No results for “invoice 2019”</EmptyTitle>
        <EmptyDescription>Check the spelling or search all workspaces.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="ghost" size="sm">
          Clear search
        </Button>
      </EmptyContent>
    </Empty>
  );
}
