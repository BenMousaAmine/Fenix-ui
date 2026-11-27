import { cn } from "@/lib/utils";
import { DemoLogo, demoBrands, type DemoBrand } from "@/registry/fenix-ui/blocks/demo-logos";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { Marquee } from "@/registry/fenix-ui/effects/marquee";

type LogoCloudProps = {
  title?: string;
  variant?: "grid" | "marquee";
  brands?: ReadonlyArray<DemoBrand>;
  className?: string;
};

function LogoCloud({ title = "Scelto da oltre 4.000 aziende in Europa", variant = "marquee", brands = demoBrands, className }: LogoCloudProps) {
  return (
    <section data-slot="logo-cloud" className={cn("py-16", className)}>
      <BlockContainer>
        <p className="text-center text-footnote text-muted-foreground">{title}</p>
        {variant === "marquee" ? (
          <Marquee className="mt-8" duration={40} gap="4rem" pauseOnHover label="Loghi dei clienti">
            {brands.map((brand) => (
              <DemoLogo key={brand.name} brand={brand} className="text-muted-foreground transition-colors duration-150 hover:text-foreground" />
            ))}
          </Marquee>
        ) : (
          <ul className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-border sm:grid-cols-3 lg:grid-cols-5">
            {brands.map((brand) => (
              <li key={brand.name} className="-mb-px -mr-px flex h-24 items-center justify-center border-b border-r border-border text-muted-foreground transition-colors duration-150 hover:bg-accent/50 hover:text-foreground">
                <DemoLogo brand={brand} />
              </li>
            ))}
          </ul>
        )}
      </BlockContainer>
    </section>
  );
}

export { LogoCloud };
