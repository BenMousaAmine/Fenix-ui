"use client";

import { useState, type ReactNode } from "react";
import { Eye } from "lucide-react";
import { demoAction } from "@/components/showcase/demo-action";
import { CartProvider, useCart } from "@/registry/fenix-ui/blocks/cart";
import { CategoryPage } from "@/registry/fenix-ui/blocks/category-page";
import { CategoryPreview } from "@/registry/fenix-ui/blocks/category-preview";
import { Checkout } from "@/registry/fenix-ui/blocks/checkout";
import { ColorSwatches } from "@/registry/fenix-ui/blocks/color-swatches";
import { products, reviewDistribution, reviews, type Product } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { CustomerAccount } from "@/registry/fenix-ui/blocks/customer-account";
import { DiscountCode, type Discount } from "@/registry/fenix-ui/blocks/discount-code";
import { FreeShippingBar } from "@/registry/fenix-ui/blocks/free-shipping-bar";
import { MiniCart } from "@/registry/fenix-ui/blocks/mini-cart";
import { OrderHistory } from "@/registry/fenix-ui/blocks/order-history";
import { OrderSummary } from "@/registry/fenix-ui/blocks/order-summary";
import { OrderTracking } from "@/registry/fenix-ui/blocks/order-tracking";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { ProductCard } from "@/registry/fenix-ui/blocks/product-card";
import { ProductCompare } from "@/registry/fenix-ui/blocks/product-compare";
import { ProductPage } from "@/registry/fenix-ui/blocks/product-page";
import { PromoSection } from "@/registry/fenix-ui/blocks/promo-section";
import { PurchaseBenefits } from "@/registry/fenix-ui/blocks/purchase-benefits";
import { QuickView } from "@/registry/fenix-ui/blocks/quick-view";
import { RecentPurchases } from "@/registry/fenix-ui/blocks/recent-purchases";
import { RecentlyViewed } from "@/registry/fenix-ui/blocks/recently-viewed";
import { Returns } from "@/registry/fenix-ui/blocks/returns";
import { ReviewsSummary } from "@/registry/fenix-ui/blocks/reviews-summary";
import { ShopTheLook } from "@/registry/fenix-ui/blocks/shop-the-look";
import { SizeGuide, SizeSelector } from "@/registry/fenix-ui/blocks/size-guide";
import { StoreLocator } from "@/registry/fenix-ui/blocks/store-locator";
import { SubscriptionSelector, type Purchase } from "@/registry/fenix-ui/blocks/subscription-selector";
import { WishlistButton } from "@/registry/fenix-ui/blocks/wishlist-button";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Slider } from "@/registry/fenix-ui/ui/slider";
import { BlockFrame } from "@/components/showcase/blocks-frame";

function Pad({ children, narrow = false }: { children: ReactNode; narrow?: boolean }) {
  return <div className={narrow ? "mx-auto max-w-md px-[var(--fenix-gutter)] py-10" : "mx-auto max-w-content px-[var(--fenix-gutter)] py-10"}>{children}</div>;
}

function Resettable({ name, title, render }: { name: string; title: string; render: (key: number) => ReactNode }) {
  const [key, setKey] = useState(0);
  return (
    <BlockFrame name={name} title={title} onReset={() => setKey((value) => value + 1)}>
      {render(key)}
    </BlockFrame>
  );
}

function StoreBar() {
  const cart = useCart();
  return (
    <div data-material="frosted-regular" className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-[var(--fenix-z-sticky)] rounded-none border-x-0 shadow-none">
      <div className="mx-auto flex max-w-content items-center gap-3 px-[var(--fenix-gutter)] py-2">
        <span className="text-body-sm font-medium">Demo store</span>
        <span className="hidden text-footnote text-muted-foreground sm:inline">The cart is shared by every block in this section.</span>
        <div className="ml-auto flex items-center gap-2">
          {cart.count > 0 && (
            <Button variant="ghost" size="sm" onClick={cart.clear}>
              Clear
            </Button>
          )}
          <MiniCart checkoutHref="#checkout" />
        </div>
      </div>
    </div>
  );
}

function CardsDemo() {
  const cart = useCart();
  const [quick, setQuick] = useState<Product | null>(null);
  return (
    <>
      <BlockFrame name="product-card" title="Product card">
        <Pad>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {products.slice(0, 4).map((product) => (
              <li key={product.id}>
                <ProductCard product={product} onQuickView={setQuick} onAdd={(item, color) => (item.sizes ? setQuick(item) : cart.add(item, { color }))} />
              </li>
            ))}
          </ul>
        </Pad>
      </BlockFrame>
      <BlockFrame name="quick-view" title="Quick view">
        <Pad>
          <div className="flex flex-wrap items-center gap-3">
            {products.slice(0, 3).map((product) => (
              <Button key={product.id} variant="outline" onClick={() => setQuick(product)}>
                <Eye />
                {product.name}
              </Button>
            ))}
          </div>
        </Pad>
      </BlockFrame>
      <QuickView product={quick} onOpenChange={(open) => !open && setQuick(null)} />
    </>
  );
}

function OptionsDemo() {
  const [color, setColor] = useState("Olive");
  const [size, setSize] = useState<string | null>("M");
  const [subtotal, setSubtotal] = useState(52);
  const [purchase, setPurchase] = useState<Purchase>({ mode: "subscribe", every: "4" });
  const [discount, setDiscount] = useState<Discount | null>(null);
  const product = products[0] as Product;
  return (
    <>
      <BlockFrame name="color-swatches" title="Colors">
        <Pad>
          <div className="flex flex-wrap items-center gap-8">
            <ProductArt icon={product.icon} hue={product.hue} tint={product.colors.find((item) => item.name === color)?.hex} className="size-28 rounded-2xl" />
            <ColorSwatches colors={product.colors} value={color} onValueChange={setColor} unavailable={["Sand"]} />
          </div>
        </Pad>
      </BlockFrame>
      <BlockFrame name="size-guide" title="Sizes and size guide">
        <Pad narrow>
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <span className="text-body-sm">Size: {size ?? "choose"}</span>
              <SizeGuide />
            </div>
            <SizeSelector sizes={["XS", "S", "M", "L", "XL"]} value={size} onValueChange={setSize} unavailable={["XS"]} lowStock={["L"]} />
          </div>
        </Pad>
      </BlockFrame>
      <BlockFrame name="wishlist-button" title="Wishlist">
        <Pad>
          <div className="flex items-center gap-4">
            <WishlistButton label="Waxed jacket" />
            <WishlistButton label="Sneaker" defaultSaved size="sm" />
            <span className="text-footnote text-muted-foreground">Tap the heart.</span>
          </div>
        </Pad>
      </BlockFrame>
      <BlockFrame name="subscription-selector" title="Subscription or one-time purchase">
        <Pad narrow>
          <SubscriptionSelector basePrice={24} value={purchase} onValueChange={setPurchase} />
        </Pad>
      </BlockFrame>
      <BlockFrame name="free-shipping-bar" title="Free shipping bar">
        <Pad narrow>
          <div className="flex flex-col gap-6">
            <FreeShippingBar subtotal={subtotal} />
            <Slider value={subtotal} min={0} max={120} step={1} aria-label="Demo subtotal" onValueChange={(value) => setSubtotal(Array.isArray(value) ? (value[0] ?? 0) : value)} />
          </div>
        </Pad>
      </BlockFrame>
      <BlockFrame name="discount-code" title="Discount code">
        <Pad narrow>
          <div className="flex flex-col gap-3">
            <DiscountCode value={discount} onChange={setDiscount} />
            <p className="text-caption text-muted-foreground">Try WELCOME15 or FREESHIP.</p>
          </div>
        </Pad>
      </BlockFrame>
      <BlockFrame name="order-summary" title="Order summary">
        <Pad narrow>
          <OrderSummary
            lines={[
              { key: "a", productId: "p1", quantity: 1, color: "Olive", size: "M" },
              { key: "b", productId: "p7", quantity: 2, color: "Sand" },
            ]}
            discount={discount}
          >
            <DiscountCode value={discount} onChange={setDiscount} />
          </OrderSummary>
        </Pad>
      </BlockFrame>
    </>
  );
}

function SectorCommerceInner() {
  const [purchasesKey, setPurchasesKey] = useState(0);
  return (
    <div>
      <StoreBar />
      <CardsDemo />
      <BlockFrame name="mini-cart" title="Mini cart">
        <Pad>
          <div className="flex flex-wrap items-center gap-3 text-body-sm text-muted-foreground">
            <MiniCart checkoutHref="#checkout" />
            The cart button opens a side drawer with quantities, free shipping and the subtotal.
          </div>
        </Pad>
      </BlockFrame>
      <OptionsDemo />
      <BlockFrame name="reviews-summary" title="Reviews">
        <Pad>
          <ReviewsSummary distribution={reviewDistribution} reviews={reviews} topics={[{ label: "Quality", score: 4.8 }, { label: "Fit", score: 4.4 }, { label: "Price", score: 4.1 }]} onWriteReview={demoAction("Write a review")} />
        </Pad>
      </BlockFrame>
      <Resettable name="product-compare" title="Product comparison" render={(key) => <Pad><ProductCompare key={key} /></Pad>} />
      <Resettable name="recently-viewed" title="Recently viewed" render={(key) => <Pad><RecentlyViewed key={key} /></Pad>} />
      <BlockFrame name="order-tracking" title="Shipment tracking">
        <Pad>
          <OrderTracking />
        </Pad>
      </BlockFrame>
      <BlockFrame name="category-preview" title="Category preview">
        <CategoryPreview />
      </BlockFrame>
      <BlockFrame name="promo-section" title="Promotion and bundle">
        <PromoSection />
      </BlockFrame>
      <BlockFrame name="purchase-benefits" title="Purchase benefits">
        <PurchaseBenefits />
        <PurchaseBenefits variant="cards" className="pt-0" />
      </BlockFrame>
      <BlockFrame name="shop-the-look" title="Shop the look">
        <ShopTheLook />
      </BlockFrame>
      <BlockFrame name="recent-purchases" title="Recent purchases" onReset={() => setPurchasesKey((value) => value + 1)}>
        <Pad>
          <div className="flex min-h-28 items-center">
            <RecentPurchases key={purchasesKey} placement="inline" interval={6000} visibleFor={4500} />
          </div>
        </Pad>
      </BlockFrame>
      <BlockFrame name="product-page" title="Product page">
        <ProductPage />
      </BlockFrame>
      <BlockFrame name="category-page" title="Category page">
        <CategoryPage />
      </BlockFrame>
      <div id="checkout" className="scroll-mt-28">
        <Resettable name="checkout" title="Checkout" render={(key) => <Checkout key={key} />} />
      </div>
      <BlockFrame name="order-history" title="Order history">
        <Pad>
          <OrderHistory onDownloadInvoice={demoAction("Download invoice")} />
        </Pad>
      </BlockFrame>
      <BlockFrame name="customer-account" title="Customer account">
        <CustomerAccount onAddAddress={demoAction("Add address")} onEditAddress={demoAction("Edit address")} onStartReturn={demoAction("Start a return")} onDownloadInvoice={demoAction("Download invoice")} onSignOut={demoAction("Sign out")} />
      </BlockFrame>
      <Resettable name="returns" title="Guided return" render={(key) => <Pad><Returns key={key} onPrintLabel={demoAction("Print label")} onDownloadLabel={demoAction("Download label")} /></Pad>} />
      <BlockFrame name="store-locator" title="Store locator">
        <Pad>
          <StoreLocator onLocate={demoAction("Find stores near me")} onDirections={demoAction("Open directions")} />
        </Pad>
      </BlockFrame>
    </div>
  );
}

export function SectorCommerce() {
  return (
    <CartProvider initial={[{ key: "p2|White|9", productId: "p2", quantity: 1, color: "White", size: "9" }]}>
      <SectorCommerceInner />
    </CartProvider>
  );
}
