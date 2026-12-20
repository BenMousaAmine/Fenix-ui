import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({ id, title, lead, className, children }: { id: string; title: string; lead: string; className?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={cn("border-b border-border bg-background px-[var(--fenix-gutter)] py-16 lg:py-20", className)}>
      <h2 id={id} className="max-w-[22ch] text-balance text-[clamp(1.875rem,3.6cqw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
        {title}
      </h2>
      <p className="mt-3 max-w-[62ch] text-pretty text-body-lg text-muted-foreground">{lead}</p>
      <div className="mt-10">{children}</div>
    </section>
  );
}
