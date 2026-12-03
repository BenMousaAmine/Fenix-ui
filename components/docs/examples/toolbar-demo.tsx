import { Bold, Italic, Link2, Underline } from "lucide-react";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@/registry/fenix-ui/ui/toolbar";

export default function ToolbarDemo() {
  return (
    <Toolbar aria-label="Formatting">
      <ToolbarGroup>
        <ToolbarButton aria-label="Bold">
          <Bold />
        </ToolbarButton>
        <ToolbarButton aria-label="Italic">
          <Italic />
        </ToolbarButton>
        <ToolbarButton aria-label="Underline">
          <Underline />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton>
        <Link2 />
        Link
      </ToolbarButton>
    </Toolbar>
  );
}
