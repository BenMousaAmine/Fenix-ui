import { Check, Minus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";

type Support = "yes" | "no" | "partial";

type ComparisonRow = { feature: string; values: ReadonlyArray<Support> };

type ComparisonProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  columns?: ReadonlyArray<string>;
  highlight?: number;
  rows?: ReadonlyArray<ComparisonRow>;
  className?: string;
};

const labels: Record<Support, string> = { yes: "Included", no: "Not included", partial: "Partially" };

function Mark({ value }: { value: Support }) {
  if (value === "yes")
    return (
      <span className="inline-flex size-6 items-center justify-center rounded-full bg-success-soft text-success-text">
        <Check className="size-3.5" aria-hidden="true" />
        <span className="sr-only">{labels.yes}</span>
      </span>
    );
  if (value === "partial")
    return (
      <span className="inline-flex size-6 items-center justify-center rounded-full bg-warning-soft text-warning-text">
        <Minus className="size-3.5" aria-hidden="true" />
        <span className="sr-only">{labels.partial}</span>
      </span>
    );
  return (
    <span className="inline-flex size-6 items-center justify-center rounded-full bg-muted text-muted-foreground">
      <X className="size-3.5" aria-hidden="true" />
      <span className="sr-only">{labels.no}</span>
    </span>
  );
}

function Comparison({
  eyebrow = "Comparison",
  title = "Why teams switch to Fenix",
  description = "The same work, with fewer tools and fewer manual steps.",
  columns = ["Fenix", "Spreadsheets", "Legacy ERPs"],
  highlight = 0,
  rows = [
    { feature: "Real-time updates", values: ["yes", "no", "partial"] },
    { feature: "No-code automations", values: ["yes", "no", "partial"] },
    { feature: "Full-featured mobile app", values: ["yes", "partial", "no"] },
    { feature: "Granular roles and permissions", values: ["yes", "no", "yes"] },
    { feature: "Set up in a day", values: ["yes", "yes", "no"] },
    { feature: "Under $20 per seat", values: ["yes", "yes", "no"] },
  ],
  className,
}: ComparisonProps) {
  return (
    <section data-slot="comparison" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="relative mx-auto mt-14 max-w-4xl overflow-x-auto">
          <table className="w-full min-w-[36rem] border-separate border-spacing-0 text-left">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr>
                <th scope="col" className="w-2/5 p-4 text-footnote font-medium text-muted-foreground">
                  Feature
                </th>
                {columns.map((column, index) => (
                  <th key={column} scope="col" className={cn("p-4 text-center text-body-sm font-semibold", index === highlight && "rounded-t-2xl bg-fenix-blue-3 text-fenix-blue-11")}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={row.feature}>
                  <th scope="row" className="border-t border-border p-4 text-body-sm font-normal">
                    {row.feature}
                  </th>
                  {row.values.map((value, index) => (
                    <td key={index} className={cn("border-t border-border p-4 text-center", index === highlight && "border-fenix-blue-5 bg-fenix-blue-3/60", index === highlight && rowIndex === rows.length - 1 && "rounded-b-2xl")}>
                      <Mark value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </BlockContainer>
    </section>
  );
}

export { Comparison };
