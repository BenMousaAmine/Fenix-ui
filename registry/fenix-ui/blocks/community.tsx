import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type CommunityStat = { icon: LucideIcon; value: string; label: string };

type CommunityProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  stats?: ReadonlyArray<CommunityStat>;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  contributors?: number;
  className?: string;
};

function Community({
  eyebrow,
  title = "Built in public, together with you",
  description = "Share plugins, themes and solutions, and help decide what comes next.",
  stats = [],
  primary = { label: "Join the chat", href: "#" },
  secondary = { label: "Contribute code", href: "#" },
  contributors = 0,
  className,
}: CommunityProps) {
  return (
    <section data-slot="community" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description}>
          <a href={primary.href} className={buttonVariants({ size: "lg" })}>
            {primary.label}
          </a>
          <a href={secondary.href} className={buttonVariants({ size: "lg", variant: "outline" })}>
            {secondary.label}
          </a>
        </SectionHeading>
        {stats.length > 0 && (
          <dl className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-2 rounded-3xl border border-border bg-card p-6">
                <dt className="order-2 text-body-sm text-muted-foreground">{stat.label}</dt>
                <dd className="order-1 flex flex-col gap-2 text-title-lg tabular-nums">
                  <stat.icon className="size-5 text-primary" aria-hidden="true" />
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {contributors > 0 && (
          <div className="mt-10 flex flex-wrap justify-center gap-1.5" role="img" aria-label={`${contributors} faces from the community`}>
            {Array.from({ length: contributors }, (_, index) => (
              <span
                key={index}
                aria-hidden="true"
                className="size-9 rounded-full ring-2 ring-background transition-transform duration-150 hover:z-10 hover:scale-125"
                style={{ background: `linear-gradient(135deg, oklch(0.75 0.13 ${(index * 47) % 360}), oklch(0.5 0.15 ${(index * 47 + 60) % 360}))` }}
              />
            ))}
          </div>
        )}
      </BlockContainer>
    </section>
  );
}

export { Community };
