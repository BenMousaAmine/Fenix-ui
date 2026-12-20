import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function Section({ id, eyebrow, title, description, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-border py-16">
      <div className="mx-auto max-w-content px-[var(--fenix-gutter)]">
        <p className="text-body-sm text-muted-foreground">{eyebrow}</p>
        <h2 className="mt-2 text-title-lg text-balance">{title}</h2>
        <p className="mt-2 max-w-prose text-body text-muted-foreground">{description}</p>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
