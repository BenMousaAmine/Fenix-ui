import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ActionPanelProps = {
  title: ReactNode;
  description?: ReactNode;
  action: ReactNode;
  tone?: "default" | "danger";
  children?: ReactNode;
  className?: string;
};

function ActionPanel({ title, description, action, tone = "default", children, className }: ActionPanelProps) {
  return (
    <section data-slot="action-panel" data-tone={tone} className={cn("flex flex-col gap-4 rounded-2xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between", tone === "danger" ? "border-fenix-red-6/60 bg-danger-soft/40" : "border-border", className)}>
      <div className="flex min-w-0 flex-col gap-1">
        <h3 className={cn("text-body font-medium", tone === "danger" && "text-danger-text")}>{title}</h3>
        {description && <p className="text-body-sm text-muted-foreground">{description}</p>}
        {children}
      </div>
      <div className="flex shrink-0 items-center gap-2">{action}</div>
    </section>
  );
}

function ActionPanelGroup({ title, description, children, className }: { title?: ReactNode; description?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div data-slot="action-panel-group" className={cn("flex flex-col gap-3", className)}>
      {(title || description) && (
        <div className="flex flex-col gap-1">
          {title && <h2 className="text-title-sm">{title}</h2>}
          {description && <p className="text-body-sm text-muted-foreground">{description}</p>}
        </div>
      )}
      {children}
    </div>
  );
}

export { ActionPanel, ActionPanelGroup };
