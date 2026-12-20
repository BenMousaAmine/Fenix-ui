"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Building2, Check, CreditCard, Lock, Store, Truck, Wallet, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartOptional, type CartLine } from "@/registry/fenix-ui/blocks/cart";
import { DiscountCode, type Discount } from "@/registry/fenix-ui/blocks/discount-code";
import { computeTotals, OrderSummary } from "@/registry/fenix-ui/blocks/order-summary";
import { price } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Input } from "@/registry/fenix-ui/ui/input";

type Address = { email: string; name: string; street: string; city: string; zip: string; phone: string };

type Card = { number: string; expiry: string; cvc: string; holder: string };

type ShippingOption = { id: string; label: string; detail: string; price: number; icon: typeof Truck };

const shippingOptions: ReadonlyArray<ShippingOption> = [
  { id: "standard", label: "Standard", detail: "1–3 business days", price: 5.9, icon: Truck },
  { id: "express", label: "Express", detail: "Tomorrow by 1 PM", price: 9.9, icon: Zap },
  { id: "store", label: "Store pickup", detail: "Fenix SoHo, from tomorrow", price: 0, icon: Store },
];

const demoLines: ReadonlyArray<CartLine> = [
  { key: "p1|Olive|M", productId: "p1", quantity: 1, color: "Olive", size: "M" },
  { key: "p7|Sand", productId: "p7", quantity: 2, color: "Sand" },
];

const steps = ["Address", "Shipping", "Payment"];

function formatCard(value: string): string {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

function brandOf(number: string): string | null {
  const digits = number.replace(/\s/g, "");
  if (/^4/.test(digits)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "Mastercard";
  if (/^3[47]/.test(digits)) return "American Express";
  return null;
}

function Field({ id, label, error, children, className }: { id: string; label: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-body-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-footnote text-danger-text">
          {error}
        </p>
      )}
    </div>
  );
}

type OrderResult = string | { error: string } | void;

type CheckoutProps = {
  lines?: ReadonlyArray<CartLine>;
  onComplete?: (order: { address: Address; shipping: string; payment: string; total: number }) => Promise<OrderResult> | OrderResult;
  className?: string;
};

function Checkout({ lines: provided, onComplete, className }: CheckoutProps) {
  const id = useId();
  const cart = useCartOptional();
  const lines = provided ?? (cart && cart.lines.length > 0 ? cart.lines : demoLines);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [address, setAddress] = useState<Address>({ email: "", name: "", street: "", city: "", zip: "", phone: "" });
  const [shipping, setShipping] = useState("standard");
  const [payment, setPayment] = useState<"card" | "paypal" | "transfer">("card");
  const [card, setCard] = useState<Card>({ number: "", expiry: "", cvc: "", holder: "" });
  const [discount, setDiscount] = useState<Discount | null>(null);
  const [newsletter, setNewsletter] = useState(true);
  const [touched, setTouched] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [paid, setPaid] = useState(0);

  const shippingPrice = shippingOptions.find((option) => option.id === shipping)?.price ?? 0;
  const threshold = shipping === "standard" ? 79 : Number.POSITIVE_INFINITY;
  const totals = computeTotals(lines, discount, shippingPrice, threshold, 0.22);

  const addressErrors: Partial<Record<keyof Address, string>> = {
    ...(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email) && { email: "Enter a valid email." }),
    ...(address.name.trim().length < 3 && { name: "Enter your full name." }),
    ...(address.street.trim().length < 5 && { street: "Enter your street address." }),
    ...(address.city.trim().length < 2 && { city: "Enter your city." }),
    ...(!/^\d{5}$/.test(address.zip) && { zip: "ZIP code must be 5 digits." }),
  };
  const expiryValid = (() => {
    const [month, year] = card.expiry.split("/").map(Number);
    if (!month || !year || month > 12) return false;
    const now = new Date();
    return 2000 + year > now.getFullYear() || (2000 + year === now.getFullYear() && month >= now.getMonth() + 1);
  })();
  const cardErrors: Partial<Record<keyof Card, string>> =
    payment === "card"
      ? {
          ...(card.number.replace(/\s/g, "").length < 15 && { number: "Check your card number." }),
          ...(!expiryValid && { expiry: "Invalid expiration date." }),
          ...(!/^\d{3,4}$/.test(card.cvc) && { cvc: "3 or 4 digits." }),
          ...(card.holder.trim().length < 3 && { holder: "Enter the name on the card." }),
        }
      : {};

  const errors = step === 0 ? addressErrors : step === 2 ? cardErrors : {};
  const go = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setTouched(false);
    setPaymentError(null);
    setStep(next);
  };

  const next = async () => {
    setTouched(true);
    const invalid = Object.keys(errors)[0];
    if (invalid) {
      document.getElementById(`${id}-${invalid}`)?.focus();
      return;
    }
    if (step < 2) return go(step + 1);
    setPaymentError(null);
    setPlacing(true);
    try {
      const result: OrderResult = onComplete ? await onComplete({ address, shipping, payment, total: totals.total }) : await new Promise<string>((resolve) => setTimeout(() => resolve(`FX-${10500 + Math.floor(Math.random() * 400)}`), 900));
      if (typeof result === "object") {
        setPaymentError(result.error);
        return;
      }
      setPaid(totals.total);
      setOrderId(result ?? "");
      cart?.clear();
    } catch {
      setPaymentError("We couldn't confirm the payment. Check your email for a confirmation before you try again.");
    } finally {
      setPlacing(false);
    }
  };

  const input = (key: string, error?: string) => ({ id: `${id}-${key}`, "aria-invalid": touched && error ? true : undefined, "aria-describedby": touched && error ? `${id}-${key}-error` : undefined });
  const shown = (error?: string) => (touched ? error : undefined);

  if (orderId !== null) {
    return (
      <section data-slot="checkout" className={cn("mx-auto flex w-full max-w-lg flex-col items-center gap-4 px-[var(--fenix-gutter)] py-16 text-center", className)} role="status">
        <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={spring.delight} className="flex size-16 items-center justify-center rounded-3xl bg-success-soft text-success-text">
          <Check className="size-8" aria-hidden="true" />
        </motion.span>
        <h1 className="text-title-lg">Thanks, we got your order!</h1>
        <p className="text-body text-muted-foreground">
          {orderId && (
            <>
              Your order number is <strong className="font-mono font-medium text-foreground">{orderId}</strong>.{" "}
            </>
          )}
          We sent a confirmation to {address.email || "your email"}.
        </p>
        <p className="text-body-sm text-muted-foreground">Total paid {price(paid)}</p>
        <Button onClick={() => { setOrderId(null); setStep(0); }}>Back to the store</Button>
      </section>
    );
  }

  return (
    <section data-slot="checkout" aria-label="Checkout" className={cn("mx-auto grid w-full max-w-content gap-8 px-[var(--fenix-gutter)] py-8 lg:grid-cols-[1fr_24rem] lg:gap-12", className)}>
      <div className="flex min-w-0 flex-col gap-6">
        <ol className="flex items-center gap-2 text-footnote" aria-label="Checkout steps">
          {steps.map((label, index) => (
            <li key={label} className="flex items-center gap-2">
              <button type="button" disabled={index >= step || placing} onClick={() => go(index)} aria-current={index === step ? "step" : undefined} className={cn("flex items-center gap-2 rounded-full py-1 pl-1 pr-3 transition-colors disabled:cursor-default", index === step ? "bg-fenix-blue-3 font-medium text-fenix-blue-11" : index < step ? "text-foreground hover:bg-accent" : "text-muted-foreground")}>
                <span className={cn("flex size-6 items-center justify-center rounded-full text-caption font-semibold", index < step ? "bg-primary text-primary-foreground" : index === step ? "bg-primary text-primary-foreground" : "bg-muted")}>{index < step ? <Check className="size-3.5" aria-hidden="true" /> : index + 1}</span>
                <span className={cn(index !== step && "sr-only sm:not-sr-only")}>{label}</span>
              </button>
              {index < steps.length - 1 && <span className="h-px w-4 bg-border sm:w-8" aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <div className="relative overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.form
              key={step}
              custom={direction}
              variants={{ enter: (dir: number) => ({ opacity: 0, x: dir * 32 }), center: { opacity: 1, x: 0 }, exit: (dir: number) => ({ opacity: 0, x: dir * -32 }) }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={spring.smooth}
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                void next();
              }}
              className="flex flex-col gap-5"
            >
              {step === 0 && (
                <>
                  <h2 className="text-title">Where should we ship it?</h2>
                  <Field id={`${id}-email`} label="Email" error={shown(addressErrors.email)}>
                    <Input {...input("email", addressErrors.email)} type="email" autoComplete="email" value={address.email} onChange={(event) => setAddress({ ...address, email: event.target.value })} />
                  </Field>
                  <label className="flex items-center gap-2 text-body-sm">
                    <Checkbox checked={newsletter} onCheckedChange={(checked) => setNewsletter(checked === true)} />
                    Send me offers and news, at most once a week
                  </label>
                  <Field id={`${id}-name`} label="Full name" error={shown(addressErrors.name)}>
                    <Input {...input("name", addressErrors.name)} autoComplete="name" value={address.name} onChange={(event) => setAddress({ ...address, name: event.target.value })} />
                  </Field>
                  <Field id={`${id}-street`} label="Address" error={shown(addressErrors.street)}>
                    <Input {...input("street", addressErrors.street)} autoComplete="street-address" placeholder="Street address" value={address.street} onChange={(event) => setAddress({ ...address, street: event.target.value })} />
                  </Field>
                  <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
                    <Field id={`${id}-city`} label="City" error={shown(addressErrors.city)}>
                      <Input {...input("city", addressErrors.city)} autoComplete="address-level2" value={address.city} onChange={(event) => setAddress({ ...address, city: event.target.value })} />
                    </Field>
                    <Field id={`${id}-zip`} label="ZIP code" error={shown(addressErrors.zip)}>
                      <Input {...input("zip", addressErrors.zip)} autoComplete="postal-code" inputMode="numeric" maxLength={5} value={address.zip} onChange={(event) => setAddress({ ...address, zip: event.target.value.replace(/\D/g, "") })} />
                    </Field>
                  </div>
                  <Field id={`${id}-phone`} label="Phone (optional)">
                    <Input id={`${id}-phone`} type="tel" autoComplete="tel" placeholder="For the courier" value={address.phone} onChange={(event) => setAddress({ ...address, phone: event.target.value })} />
                  </Field>
                </>
              )}
              {step === 1 && (
                <>
                  <h2 className="text-title">How would you like to get it?</h2>
                  <div role="radiogroup" aria-label="Shipping" className="flex flex-col gap-2">
                    {shippingOptions.map((option) => {
                      const free = (option.id === "standard" && totals.subtotal - totals.discountValue >= 79) || Boolean(discount?.freeShipping);
                      return (
                        <button key={option.id} type="button" role="radio" aria-checked={shipping === option.id} onClick={() => setShipping(option.id)} className={cn("flex items-center gap-4 rounded-2xl border p-4 text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", shipping === option.id ? "border-primary bg-fenix-blue-3/30" : "border-border hover:bg-accent/40")}>
                          <option.icon className="size-5 text-muted-foreground" aria-hidden="true" />
                          <span className="flex flex-1 flex-col">
                            <span className="text-body-sm font-medium">{option.label}</span>
                            <span className="text-caption text-muted-foreground">{option.detail}</span>
                          </span>
                          <span className="text-body-sm tabular-nums">{option.price === 0 || free ? "Free" : price(option.price)}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="rounded-2xl bg-muted/50 p-4 text-body-sm">
                    <p className="font-medium">Deliver to</p>
                    <p className="text-muted-foreground">
                      {address.name}, {address.street}, {address.zip} {address.city}
                    </p>
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <h2 className="text-title">Payment</h2>
                  <div role="radiogroup" aria-label="Payment method" className="grid grid-cols-3 gap-2">
                    {[
                      { id: "card" as const, label: "Card", icon: CreditCard },
                      { id: "paypal" as const, label: "PayPal", icon: Wallet },
                      { id: "transfer" as const, label: "Bank transfer", icon: Building2 },
                    ].map((method) => (
                      <button key={method.id} type="button" role="radio" aria-checked={payment === method.id} onClick={() => setPayment(method.id)} className={cn("flex flex-col items-center gap-2 rounded-2xl border p-3 text-body-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", payment === method.id ? "border-primary bg-fenix-blue-3/30 font-medium" : "border-border hover:bg-accent/40")}>
                        <method.icon className="size-5" aria-hidden="true" />
                        {method.label}
                      </button>
                    ))}
                  </div>
                  {payment === "card" && (
                    <div className="flex flex-col gap-4">
                      <Field id={`${id}-number`} label="Card number" error={shown(cardErrors.number)}>
                        <div className="relative">
                          <Input {...input("number", cardErrors.number)} inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={card.number} onChange={(event) => setCard({ ...card, number: formatCard(event.target.value) })} className="pr-28 font-mono" />
                          {brandOf(card.number) && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-caption font-semibold text-muted-foreground">{brandOf(card.number)}</span>}
                        </div>
                      </Field>
                      <div className="grid grid-cols-2 gap-4">
                        <Field id={`${id}-expiry`} label="Expiration date" error={shown(cardErrors.expiry)}>
                          <Input {...input("expiry", cardErrors.expiry)} inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={card.expiry} onChange={(event) => setCard({ ...card, expiry: formatExpiry(event.target.value) })} className="font-mono" />
                        </Field>
                        <Field id={`${id}-cvc`} label="Security code" error={shown(cardErrors.cvc)}>
                          <Input {...input("cvc", cardErrors.cvc)} inputMode="numeric" autoComplete="cc-csc" placeholder="123" maxLength={4} value={card.cvc} onChange={(event) => setCard({ ...card, cvc: event.target.value.replace(/\D/g, "") })} className="font-mono" />
                        </Field>
                      </div>
                      <Field id={`${id}-holder`} label="Name on card" error={shown(cardErrors.holder)}>
                        <Input {...input("holder", cardErrors.holder)} autoComplete="cc-name" value={card.holder} onChange={(event) => setCard({ ...card, holder: event.target.value })} />
                      </Field>
                    </div>
                  )}
                  {payment === "paypal" && <p className="rounded-2xl bg-muted/50 p-4 text-body-sm text-muted-foreground">After you confirm, we&apos;ll take you to PayPal to complete the payment.</p>}
                  {payment === "transfer" && <p className="rounded-2xl bg-muted/50 p-4 text-body-sm text-muted-foreground">You&apos;ll get the bank details and reference by email. We ship as soon as the transfer arrives, usually within 1–2 days.</p>}
                  <p className="flex items-center gap-2 text-caption text-muted-foreground">
                    <Lock className="size-3.5" aria-hidden="true" />
                    Encrypted payment. We never store your card details.
                  </p>
                </>
              )}
              {touched && Object.keys(errors).length > 0 && (
                <p role="alert" className="text-footnote text-danger-text">
                  Check the highlighted fields.
                </p>
              )}
              {paymentError && (
                <p role="alert" className="text-footnote text-danger-text">
                  {paymentError}
                </p>
              )}
              <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
                {step > 0 ? (
                  <Button type="button" variant="ghost" disabled={placing} onClick={() => go(step - 1)}>
                    <ArrowLeft />
                    Back
                  </Button>
                ) : (
                  <span />
                )}
                <Button type="submit" size="lg" loading={placing}>
                  {step === 2 ? `Pay ${price(totals.total)}` : "Continue"}
                </Button>
              </div>
            </motion.form>
          </AnimatePresence>
        </div>
      </div>
      <div className="lg:sticky lg:top-6 lg:self-start">
        <OrderSummary lines={lines} discount={discount} shipping={shippingPrice} threshold={threshold}>
          <DiscountCode value={discount} onChange={setDiscount} />
        </OrderSummary>
      </div>
    </section>
  );
}

export { Checkout };
