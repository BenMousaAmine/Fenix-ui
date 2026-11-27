import { Award, Lock, ShieldCheck, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";

type Rating = { source: string; score: string; reviews: string };

type TrustStripProps = {
  ratings?: ReadonlyArray<Rating>;
  badges?: ReadonlyArray<string>;
  className?: string;
};

const badgeIcons = [ShieldCheck, Lock, Award];

function TrustStrip({
  ratings = [
    { source: "Recensioni verificate", score: "4,9", reviews: "1.240 recensioni" },
    { source: "Store delle app", score: "4,8", reviews: "3.500 valutazioni" },
  ],
  badges = ["SOC 2 Type II", "GDPR", "ISO 27001"],
  className,
}: TrustStripProps) {
  return (
    <section data-slot="trust-strip" className={cn("py-10", className)}>
      <BlockContainer>
        <div className="flex flex-col items-center justify-center gap-6 rounded-2xl border border-border bg-card px-6 py-5 sm:flex-row sm:gap-10">
          {ratings.map((rating) => (
            <div key={rating.source} className="flex items-center gap-3">
              <span className="text-title font-semibold tabular-nums">{rating.score}</span>
              <span className="flex flex-col">
                <span className="flex gap-0.5 text-fenix-amber-9" aria-label={`${rating.score} su 5`}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} aria-hidden="true" className="size-3 fill-current" />
                  ))}
                </span>
                <span className="text-caption text-muted-foreground">
                  {rating.source} · {rating.reviews}
                </span>
              </span>
            </div>
          ))}
          <span aria-hidden="true" className="hidden h-8 w-px bg-border sm:block" />
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {badges.map((badge, index) => {
              const Icon = badgeIcons[index % badgeIcons.length] ?? ShieldCheck;
              return (
                <li key={badge} className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-caption font-medium text-muted-foreground">
                  <Icon className="size-3.5 text-success-text" />
                  {badge}
                </li>
              );
            })}
          </ul>
        </div>
      </BlockContainer>
    </section>
  );
}

export { TrustStrip };
