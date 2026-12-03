import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/registry/fenix-ui/ui/resizable";

export default function ResizableDemo() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="min-h-64 max-w-xl rounded-2xl border border-border bg-card">
      <ResizablePanel defaultSize="30%" minSize="20%">
        <div className="flex h-full items-center justify-center p-6 text-body-sm font-medium">Files</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="70%">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="65%">
            <div className="flex h-full items-center justify-center p-6 text-body-sm font-medium">Editor</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="35%" minSize="15%">
            <div className="flex h-full items-center justify-center p-6 text-body-sm font-medium">Terminal</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
