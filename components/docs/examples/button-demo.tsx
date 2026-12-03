import { Trash2 } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Save</Button>
      <Button variant="soft">Share</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="outline">Export</Button>
      <Button variant="ghost">Details</Button>
      <Button variant="destructive">
        <Trash2 />
        Delete
      </Button>
      <Button variant="destructive-soft">Remove</Button>
      <Button variant="link">Learn more</Button>
    </div>
  );
}
