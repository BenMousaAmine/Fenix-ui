import { Circle, Hand, MousePointer2, Square, Type } from "lucide-react";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@/registry/fenix-ui/ui/toolbar";

export default function ToolbarVertical() {
  return (
    <Toolbar orientation="vertical" aria-label="Tools">
      <ToolbarGroup className="flex-col">
        <ToolbarButton aria-label="Select">
          <MousePointer2 />
        </ToolbarButton>
        <ToolbarButton aria-label="Pan">
          <Hand />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup className="flex-col">
        <ToolbarButton aria-label="Rectangle">
          <Square />
        </ToolbarButton>
        <ToolbarButton aria-label="Ellipse">
          <Circle />
        </ToolbarButton>
        <ToolbarButton aria-label="Text">
          <Type />
        </ToolbarButton>
      </ToolbarGroup>
    </Toolbar>
  );
}
