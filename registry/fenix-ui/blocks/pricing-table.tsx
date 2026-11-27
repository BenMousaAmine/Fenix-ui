import { Fragment } from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { buttonVariants } from "@/registry/fenix-ui/ui/button";

type Cell = boolean | string;

type FeatureGroup = { title: string; rows: ReadonlyArray<{ feature: string; values: ReadonlyArray<Cell> }> };

type PricingTableProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  plans?: ReadonlyArray<{ name: string; price: string; href: string; featured?: boolean }>;
  groups?: ReadonlyArray<FeatureGroup>;
  className?: string;
};

function Value({ value }: { value: Cell }) {
  if (value === true)
    return (
      <>
        <Check className="mx-auto size-4 text-primary" aria-hidden="true" />
        <span className="sr-only">Incluso</span>
      </>
    );
  if (value === false)
    return (
      <>
        <Minus className="mx-auto size-4 text-fenix-gray-7" aria-hidden="true" />
        <span className="sr-only">Non incluso</span>
      </>
    );
  return <span className="text-body-sm">{value}</span>;
}

function PricingTable({
  eyebrow = "Confronta i piani",
  title = "Tutte le funzioni, piano per piano",
  description = "Ogni piano include aggiornamenti, backup giornalieri e app mobile.",
  plans = [
    { name: "Starter", price: "Gratis", href: "#" },
    { name: "Pro", price: "€ 19", href: "#", featured: true },
    { name: "Enterprise", price: "Su misura", href: "#" },
  ],
  groups = [
    {
      title: "Uso",
      rows: [
        { feature: "Persone", values: ["3", "Illimitate", "Illimitate"] },
        { feature: "Ordini al mese", values: ["1.000", "Illimitati", "Illimitati"] },
        { feature: "Spazio per file", values: ["5 GB", "100 GB", "Su misura"] },
      ],
    },
    {
      title: "Funzioni",
      rows: [
        { feature: "Report e dashboard", values: [true, true, true] },
        { feature: "Automazioni", values: ["5 attive", true, true] },
        { feature: "Integrazioni premium", values: [false, true, true] },
        { feature: "API e webhook", values: [false, true, true] },
      ],
    },
    {
      title: "Sicurezza e supporto",
      rows: [
        { feature: "SSO e SCIM", values: [false, false, true] },
        { feature: "Registro attività", values: ["7 giorni", "1 anno", "7 anni"] },
        { feature: "Supporto", values: ["Email", "Chat", "Dedicato"] },
        { feature: "SLA di disponibilità", values: [false, "99,9%", "99,99%"] },
      ],
    },
  ],
  className,
}: PricingTableProps) {
  return (
    <section data-slot="pricing-table" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="relative mt-14 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-separate border-spacing-0">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr>
                <td className="w-1/3" />
                {plans.map((plan) => (
                  <th key={plan.name} scope="col" className={cn("px-4 pb-6 pt-4 text-center align-bottom", plan.featured && "rounded-t-3xl bg-fenix-blue-3/60")}>
                    <span className="block text-title-sm">{plan.name}</span>
                    <span className="mt-1 block text-body-sm font-normal text-muted-foreground">{plan.price}</span>
                    <a href={plan.href} className={cn(buttonVariants({ size: "sm", variant: plan.featured ? "primary" : "outline" }), "mt-4 w-full")}>
                      Scegli {plan.name}
                    </a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groups.map((group, groupIndex) => (
                <Fragment key={group.title}>
                  <tr>
                    <th scope="colgroup" colSpan={plans.length + 1} className="border-b border-border pb-3 pt-8 text-left text-footnote font-semibold uppercase tracking-wider text-muted-foreground">
                      {group.title}
                    </th>
                  </tr>
                  {group.rows.map((row, rowIndex) => (
                    <tr key={row.feature}>
                      <th scope="row" className="border-b border-border py-3.5 pr-4 text-left text-body-sm font-normal">
                        {row.feature}
                      </th>
                      {row.values.map((value, index) => (
                        <td
                          key={index}
                          className={cn(
                            "border-b border-border px-4 py-3.5 text-center",
                            plans[index]?.featured && "bg-fenix-blue-3/60",
                            plans[index]?.featured && groupIndex === groups.length - 1 && rowIndex === group.rows.length - 1 && "rounded-b-3xl border-b-0",
                          )}
                        >
                          <Value value={value} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </BlockContainer>
    </section>
  );
}

export { PricingTable };
