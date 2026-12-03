import { Separator } from "@/registry/fenix-ui/ui/separator";

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-xs">
      <p className="text-body-sm font-medium">Fenix UI</p>
      <p className="text-footnote text-muted-foreground">Components built on Base UI.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-body-sm">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Blocks</span>
        <Separator orientation="vertical" />
        <span>Templates</span>
      </div>
    </div>
  );
}
