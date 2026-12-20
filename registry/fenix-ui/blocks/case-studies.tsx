import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoLogo, type DemoBrand } from "@/registry/fenix-ui/blocks/demo-logos";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { RevealGroup, RevealItem } from "@/registry/fenix-ui/effects/reveal";

type CaseStudy = { brand: DemoBrand; sector: string; metric: string; metricLabel: string; quote: string; href: string; hue: number };

type CaseStudiesProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  cases: ReadonlyArray<CaseStudy>;
  className?: string;
};

function CaseStudies({
  eyebrow,
  title = "Customer stories",
  description,
  cases,
  className,
}: CaseStudiesProps) {
  return (
    <section data-slot="case-studies" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {cases.map((item) => (
            <RevealItem key={item.brand.name}>
              <a
                href={item.href}
                className="group/case flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card outline-none transition-[translate,box-shadow] duration-[var(--fenix-duration-snappy)] ease-spring hover:-translate-y-1 hover:shadow-lg focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:hover:translate-y-0"
              >
                <div className="flex h-40 items-center justify-center text-white" style={{ background: `linear-gradient(140deg, oklch(0.66 0.16 ${item.hue}), oklch(0.38 0.15 ${item.hue + 40}))` }}>
                  <DemoLogo brand={item.brand} className="text-title" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="text-caption font-medium uppercase tracking-wider text-muted-foreground">{item.sector}</span>
                  <p className="text-display-sm tracking-tight">{item.metric}</p>
                  <p className="-mt-2 text-body-sm text-muted-foreground">{item.metricLabel}</p>
                  <p className="text-body-sm">&ldquo;{item.quote}&rdquo;</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-2 text-body-sm font-medium text-primary">
                    Read the story
                    <ArrowUpRight className="size-4 transition-transform duration-150 group-hover/case:-translate-y-0.5 group-hover/case:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </BlockContainer>
    </section>
  );
}

export { CaseStudies };
