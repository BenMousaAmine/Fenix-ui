import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/registry/fenix-ui/ui/resizable";

export default function ResizableCollapsible() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="min-h-48 max-w-xl rounded-2xl border border-border bg-card">
      <ResizablePanel defaultSize="25%" minSize="15%" collapsible collapsedSize="0%">
        <div className="flex h-full items-center justify-center p-4 text-body-sm font-medium">Sidebar</div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="75%">
        <div className="flex h-full items-center justify-center p-4 text-body-sm text-muted-foreground">Drag the line to the left to hide the sidebar</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
