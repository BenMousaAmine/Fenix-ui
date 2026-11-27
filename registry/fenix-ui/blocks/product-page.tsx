"use client";

import { useState, type PointerEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartOptional } from "@/registry/fenix-ui/blocks/cart";
import { ColorSwatches } from "@/registry/fenix-ui/blocks/color-swatches";
import { price, products, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { SizeGuide, SizeSelector } from "@/registry/fenix-ui/blocks/size-guide";
import { WishlistButton } from "@/registry/fenix-ui/blocks/wishlist-button";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/registry/fenix-ui/ui/accordion";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/registry/fenix-ui/ui/breadcrumb";
import { Button } from "@/registry/fenix-ui/ui/button";
import { toast } from "@/registry/fenix-ui/ui/toast";

type ProductPageProps = {
  product?: Product;
  onAdd?: (product: Product, options: { color: string; size?: string; quantity: number }) => void;
  className?: string;
};

function Gallery({ product, color }: { product: Product; color: number }) {
  const [view, setView] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const tint = product.colors[color]?.hex;
  const angles = [color, color + 1, color + 2, color + 3];

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setZoom({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 });
  };

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row">
      <div role="tablist" aria-label="Immagini del prodotto" className="flex gap-2 md:flex-col">
        {angles.map((angle, index) => (
          <button key={index} type="button" role="tab" aria-selected={view === index} aria-label={`Immagine ${index + 1}`} onClick={() => setView(index)} className="w-16 overflow-hidden rounded-xl outline-none ring-offset-2 ring-offset-background transition-shadow aria-selected:ring-2 aria-selected:ring-foreground focus-visible:ring-2 focus-visible:ring-ring">
            <ProductArt icon={product.icon} hue={product.hue + index * 10} tint={tint} angle={angle} className="rounded-xl" />
          </button>
        ))}
      </div>
      <div className="relative flex-1 cursor-zoom-in overflow-hidden rounded-3xl" onPointerMove={onMove} onPointerLeave={() => setZoom(null)}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={`${view}-${color}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={spring.smooth}>
            <ProductArt
              icon={product.icon}
              hue={product.hue + view * 10}
              tint={tint}
              angle={angles[view]}
              label={`${product.name}, ${product.colors[color]?.name ?? ""}, immagine ${view + 1}`}
              className="rounded-3xl transition-transform duration-200 ease-out"
              iconClassName="transition-transform duration-200"
            />
          </motion.div>
        </AnimatePresence>
        {zoom && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block" style={{ transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` }}>
            <ProductArt icon={product.icon} hue={product.hue + view * 10} tint={tint} angle={angles[view]} className="rounded-none" />
          </div>
        )}
        {product.badge && (
          <Badge variant={product.badge === "Saldi" ? "danger" : "primary"} className="absolute left-4 top-4">
            {product.badge}
          </Badge>
        )}
      </div>
    </div>
  );
}

function ProductPage({ product = products[0] as Product, onAdd, className }: ProductPageProps) {
  const cart = useCartOptional();
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [missingSize, setMissingSize] = useState(false);
  const colorIndex = Math.max(0, product.colors.findIndex((item) => item.name === color));

  const add = () => {
    if (product.sizes && !size) {
      setMissingSize(true);
      return;
    }
    const options = { color, size: size ?? undefined, quantity };
    if (onAdd) onAdd(product, options);
    else if (cart) cart.add(product, options);
    else toast.success(`${product.name} aggiunto al carrello`);
  };

  return (
    <article data-slot="product-page" className={cn("mx-auto grid w-full max-w-content gap-10 px-[var(--fenix-gutter)] py-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14", className)}>
      <div className="flex flex-col gap-4 lg:col-span-2">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Negozio</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">{product.category}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{product.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="lg:sticky lg:top-6 lg:self-start">
        <Gallery product={product} color={colorIndex} />
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-body-sm text-muted-foreground">{product.brand}</p>
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-display-sm tracking-tight">{product.name}</h1>
            <WishlistButton label={product.name} className="shrink-0 border border-border" />
          </div>
          <a href="#recensioni" className="flex w-fit items-center gap-2 text-body-sm text-muted-foreground hover:text-foreground">
            <span className="flex gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} className={cn("size-4", index < Math.round(product.rating) ? "fill-fenix-amber-9 text-fenix-amber-9" : "text-fenix-gray-6")} />
              ))}
            </span>
            {product.rating.toLocaleString("it-IT")} · {product.reviews} recensioni
          </a>
        </div>
        <p className="flex items-baseline gap-3">
          <span className="text-title-lg tabular-nums">{price(product.price)}</span>
          {product.compareAt && (
            <>
              <span className="text-body tabular-nums text-muted-foreground line-through">{price(product.compareAt)}</span>
              <Badge variant="danger" size="sm">
                Risparmi {price(product.compareAt - product.price)}
              </Badge>
            </>
          )}
        </p>
        <p className="text-body text-muted-foreground">{product.description}</p>
        <ColorSwatches colors={product.colors} value={color} onValueChange={setColor} />
        {product.sizes && (
          <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between">
              <p className="text-body-sm">
                <span className="text-muted-foreground">Taglia: </span>
                <span className="font-medium">{size ?? "scegli"}</span>
              </p>
              <SizeGuide />
            </div>
            <SizeSelector sizes={product.sizes} value={size} onValueChange={(next) => { setSize(next); setMissingSize(false); }} unavailable={["XS"]} lowStock={["L"]} invalid={missingSize} />
            {missingSize && (
              <p role="alert" className="text-footnote text-danger-text">
                Scegli una taglia per continuare.
              </p>
            )}
          </div>
        )}
        <div className="flex gap-3">
          <div className="flex items-center rounded-xl border border-border">
            <Button variant="ghost" size="icon-lg" aria-label="Diminuisci quantità" disabled={quantity <= 1} onClick={() => setQuantity((value) => value - 1)}>
              <Minus />
            </Button>
            <span className="w-8 text-center tabular-nums" aria-live="polite">
              {quantity}
            </span>
            <Button variant="ghost" size="icon-lg" aria-label="Aumenta quantità" disabled={quantity >= product.stock} onClick={() => setQuantity((value) => value + 1)}>
              <Plus />
            </Button>
          </div>
          <Button size="lg" className="flex-1" onClick={add}>
            <ShoppingBag />
            Aggiungi al carrello
          </Button>
        </div>
        {product.stock <= 12 && <p className="text-footnote text-warning-text">Ne restano solo {product.stock}, ordina presto.</p>}
        <ul className="grid gap-3 rounded-2xl bg-muted/50 p-4 text-body-sm sm:grid-cols-3">
          {[
            { icon: Truck, text: "Gratis sopra 79 €" },
            { icon: RotateCcw, text: "Reso gratuito in 30 giorni" },
            { icon: ShieldCheck, text: "Garanzia 2 anni" },
          ].map((item) => (
            <li key={item.text} className="flex items-center gap-2">
              <item.icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              {item.text}
            </li>
          ))}
        </ul>
        <Accordion defaultValue={["dettagli"]}>
          <AccordionItem value="dettagli">
            <AccordionTrigger>Dettagli e materiali</AccordionTrigger>
            <AccordionContent>Esterno 100% cotone cerato, fodera in cotone a quadri. Prodotto in Portogallo in un laboratorio certificato.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="cura">
            <AccordionTrigger>Cura</AccordionTrigger>
            <AccordionContent>Non lavare in lavatrice. Spazzola a secco e ricera una volta all&apos;anno con la cera apposita.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="spedizione">
            <AccordionTrigger>Spedizione e resi</AccordionTrigger>
            <AccordionContent>Consegna in 1–3 giorni lavorativi. Reso gratuito entro 30 giorni dal ricevimento.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </article>
  );
}

export { ProductPage };
