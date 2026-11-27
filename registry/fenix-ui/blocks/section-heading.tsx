import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "start";
  as?: "h1" | "h2" | "h3";
  size?: "md" | "lg";
  children?: ReactNode;
  className?: string;
};

function SectionHeading({ eyebrow, title, description, align = "center", as: Heading = "h2", size = "md", children, className }: SectionHeadingProps) {
  return (
    <div data-slot="section-heading" className={cn("flex flex-col gap-4", align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl items-start", className)}>
      {eyebrow && <p className="font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>}
      <Heading className={cn("text-balance tracking-tight", size === "lg" ? "text-display" : "text-display-sm")}>{title}</Heading>
      {description && <p className="max-w-prose text-pretty text-body-lg text-muted-foreground">{description}</p>}
      {children && <div className={cn("mt-2 flex flex-wrap gap-3", align === "center" && "justify-center")}>{children}</div>}
    </div>
  );
}

function BlockContainer({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-content px-[var(--fenix-gutter)]", className)}>{children}</div>;
}

export { BlockContainer, SectionHeading };
