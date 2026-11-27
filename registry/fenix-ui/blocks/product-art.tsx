import type { LucideIcon } from "lucide-react";
import { Backpack, Coffee, Footprints, Gem, Glasses, Headphones, Lamp, Shirt, Umbrella, Watch } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductIcon } from "@/registry/fenix-ui/blocks/commerce-demo-data";

const icons: Record<ProductIcon, LucideIcon> = {
  shirt: Shirt,
  shoe: Footprints,
  watch: Watch,
  backpack: Backpack,
  glasses: Glasses,
  headphones: Headphones,
  mug: Coffee,
  lamp: Lamp,
  umbrella: Umbrella,
  gem: Gem,
};

type ProductArtProps = {
  icon: ProductIcon;
  hue: number;
  tint?: string;
  angle?: number;
  label?: string;
  className?: string;
  iconClassName?: string;
};

function ProductArt({ icon, hue, tint, angle = 0, label, className, iconClassName }: ProductArtProps) {
  const Icon = icons[icon];
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-slot="product-art"
      className={cn("relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl", className)}
      style={{ background: `radial-gradient(80% 70% at ${30 + angle * 20}% 20%, oklch(0.96 0.03 ${hue}), oklch(0.86 0.06 ${hue}) 60%, oklch(0.78 0.08 ${hue + 20}))` }}
    >
      <span aria-hidden="true" className="absolute bottom-[14%] h-[6%] w-1/2 rounded-[50%] bg-black/15 blur-md" />
      <Icon className={cn("relative size-1/2 drop-shadow-[0_12px_18px_rgb(0_0_0/0.18)]", iconClassName)} strokeWidth={1.25} style={{ color: tint ?? `oklch(0.42 0.09 ${hue})`, rotate: `${angle * 8}deg` }} />
    </div>
  );
}

export { ProductArt };
