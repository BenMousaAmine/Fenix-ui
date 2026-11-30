import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight, Lock, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

type BrowserMockupProps = {
  url?: string;
  children: ReactNode;
  label?: string;
  className?: string;
  contentClassName?: string;
};

function BrowserMockup({ url = "fenix.example", children, label = "Anteprima nel browser", className, contentClassName }: BrowserMockupProps) {
  return (
    <figure aria-label={label} data-slot="browser-mockup" className={cn("overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_60px_-30px_rgb(0_0_0/0.4)]", className)}>
      <div className="flex items-center gap-3 border-b border-border bg-muted/50 px-3 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="hidden items-center gap-1 text-muted-foreground sm:flex" aria-hidden="true">
          <ChevronLeft className="size-4" />
          <ChevronRight className="size-4 opacity-50" />
        </span>
        <span className="mx-auto flex h-7 w-full max-w-md min-w-0 items-center justify-center gap-1.5 rounded-lg bg-card px-3 text-caption text-muted-foreground ring-1 ring-border">
          <Lock className="size-3 shrink-0" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </span>
        <RotateCw className="hidden size-3.5 text-muted-foreground sm:block" aria-hidden="true" />
      </div>
      <div className={cn("relative bg-background", contentClassName)}>{children}</div>
    </figure>
  );
}

export { BrowserMockup };
