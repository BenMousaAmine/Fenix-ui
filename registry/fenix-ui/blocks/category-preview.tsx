import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductIcon } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";

type CategoryTile = { name: string; count: number; icon: ProductIcon; hue: number; href: string };

type CategoryPreviewProps = {
  title?: string;
  description?: string;
  categories?: ReadonlyArray<CategoryTile>;
  className?: string;
};

const defaultCategories: ReadonlyArray<CategoryTile> = [
  { name: "Abbigliamento", count: 128, icon: "shirt", hue: 70, href: "#" },
  { name: "Scarpe", count: 54, icon: "shoe", hue: 30, href: "#" },
  { name: "Accessori", count: 96, icon: "backpack", hue: 160, href: "#" },
  { name: "Casa", count: 41, icon: "lamp", hue: 50, href: "#" },
  { name: "Elettronica", count: 23, icon: "headphones", hue: 262, href: "#" },
];

function CategoryPreview({ title = "Compra per categoria", description = "Tutto quello che ti serve, diviso per stanza e per stagione.", categories = defaultCategories, className }: CategoryPreviewProps) {
  return (
    <section data-slot="category-preview" className={cn("py-16", className)}>
      <BlockContainer>
        <SectionHeading title={title} description={description} align="start" />
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-6">
          {categories.map((category, index) => (
            <li key={category.name} className={cn(index < 2 ? "md:col-span-3" : "md:col-span-2", index === 0 && "col-span-2")}>
              <a href={category.href} className="group/category relative block overflow-hidden rounded-3xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                <ProductArt icon={category.icon} hue={category.hue} className={cn("rounded-3xl transition-transform duration-[var(--fenix-duration-smooth)] ease-spring group-hover/category:scale-[1.03] motion-reduce:transform-none", index < 2 ? "aspect-[16/10]" : "aspect-square")} />
                <span className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-background/85 px-4 py-3 backdrop-blur">
                  <span className="flex flex-col">
                    <span className="text-body-sm font-medium">{category.name}</span>
                    <span className="text-caption text-muted-foreground">{category.count} prodotti</span>
                  </span>
                  <ArrowUpRight className="size-4 transition-transform group-hover/category:-translate-y-0.5 group-hover/category:translate-x-0.5" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </BlockContainer>
    </section>
  );
}

export { CategoryPreview };
