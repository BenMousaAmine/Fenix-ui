import { Copy, Pencil, Share2, Trash2 } from "lucide-react";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@/registry/fenix-ui/ui/toolbar";

export default function ToolbarLiquid() {
  return (
    <Toolbar material="liquid" aria-label="File actions">
      <ToolbarButton aria-label="Edit">
        <Pencil />
      </ToolbarButton>
      <ToolbarButton aria-label="Duplicate">
        <Copy />
      </ToolbarButton>
      <ToolbarButton aria-label="Share">
        <Share2 />
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton aria-label="Delete">
        <Trash2 />
      </ToolbarButton>
    </Toolbar>
  );
}
