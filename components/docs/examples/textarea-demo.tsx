import { Label } from "@/registry/fenix-ui/ui/label";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";

export default function TextareaDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="textarea-demo-notes">Notes</Label>
      <Textarea id="textarea-demo-notes" placeholder="The field grows as you type." aria-describedby="textarea-demo-hint" />
      <p id="textarea-demo-hint" className="text-footnote text-muted-foreground">
        Only your team can see these notes.
      </p>
    </div>
  );
}
