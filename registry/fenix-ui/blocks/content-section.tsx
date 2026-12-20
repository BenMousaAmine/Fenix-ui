import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";

type ContentSectionProps = {
  eyebrow?: string;
  title?: string;
  lead?: ReactNode;
  children?: ReactNode;
  media?: ReactNode;
  className?: string;
};

function DefaultBody() {
  return (
    <>
      <p>
        In 2019 we ran an online store with three people and eleven different tools. Every Monday we spent the morning copying numbers from one spreadsheet to another, and by Tuesday we found out they were already out of date.
      </p>
      <p>Fenix was born to fix that: one place where orders, customers and inventory speak the same language.</p>
      <ul>
        {["A single source of truth for the whole team", "Numbers that update as things happen", "Automations anyone can build"].map((item) => (
          <li key={item}>
            <Check aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <blockquote>
        <p>&ldquo;The best software is the kind you don&apos;t notice you&apos;re using. You only notice the time it gives back.&rdquo;</p>
        <cite>Emma Carter, cofounder</cite>
      </blockquote>
      <h3>What we learned</h3>
      <p>Every new feature starts with a customer conversation. If we can&apos;t explain it in one sentence, we don&apos;t build it.</p>
    </>
  );
}

function ContentSection({
  eyebrow,
  title = "From a Monday morning problem to a tool we use every day",
  lead = "How three people tired of copying numbers built the tool they wanted to use.",
  children,
  media,
  className,
}: ContentSectionProps) {
  return (
    <section data-slot="content-section" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          {eyebrow && <p className="mb-4 font-mono text-caption uppercase tracking-widest text-primary">{eyebrow}</p>}
          <h2 className="text-balance text-display-sm tracking-tight">{title}</h2>
          <p className="mt-6 text-pretty text-body-lg text-muted-foreground">{lead}</p>
          <div className="mt-8 overflow-hidden rounded-3xl border border-border">
            {media ?? <div role="img" aria-label="The team at work" className="aspect-[4/3] [background:radial-gradient(80%_80%_at_20%_20%,oklch(0.78_0.12_262/0.6),transparent),radial-gradient(70%_70%_at_90%_80%,oklch(0.78_0.14_30/0.5),transparent),var(--muted)]" />}
          </div>
        </div>
        <div className="flex max-w-prose flex-col gap-5 text-body-lg text-muted-foreground [&_blockquote]:my-4 [&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-6 [&_blockquote_p]:text-title-sm [&_blockquote_p]:text-foreground [&_cite]:mt-3 [&_cite]:block [&_cite]:text-body-sm [&_cite]:not-italic [&_h3]:mt-6 [&_h3]:text-title [&_h3]:text-foreground [&_li]:flex [&_li]:items-start [&_li]:gap-3 [&_li]:text-foreground [&_li_svg]:mt-1.5 [&_li_svg]:size-4 [&_li_svg]:shrink-0 [&_li_svg]:text-primary [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-3">
          {children ?? <DefaultBody />}
        </div>
      </BlockContainer>
    </section>
  );
}

export { ContentSection };
