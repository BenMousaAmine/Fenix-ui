import { FolderPlus, Upload } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/registry/fenix-ui/ui/empty";

export default function EmptyDemo() {
  return (
    <Empty className="max-w-lg">
      <EmptyHeader>
        <EmptyMedia>
          <FolderPlus />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>Create your first project, or import one from another tool.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>New project</Button>
        <Button variant="outline">
          <Upload />
          Import
        </Button>
      </EmptyContent>
    </Empty>
  );
}
