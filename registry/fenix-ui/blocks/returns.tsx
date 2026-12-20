"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Check, Download, PackageOpen, Printer } from "lucide-react";
import { cn } from "@/lib/utils";
import { findProduct, orders, price, type Order } from "@/registry/fenix-ui/blocks/commerce-demo-data";
import { ProductArt } from "@/registry/fenix-ui/blocks/product-art";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/registry/fenix-ui/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";

const reasons = [
  { value: "size", label: "Wrong size" },
  { value: "color", label: "Color differs from the photo" },
  { value: "defect", label: "Defective item" },
  { value: "changed-mind", label: "Changed my mind" },
  { value: "other", label: "Other" },
];

type ReturnsProps = {
  order?: Order;
  onSubmit?: (request: { orderId: string; items: ReadonlyArray<string>; reason: string; refund: string; note: string }) => Promise<void> | void;
  onPrintLabel?: () => void;
  onDownloadLabel?: () => void;
  className?: string;
};

function Returns({ order = orders[1] as Order, onSubmit, onPrintLabel, onDownloadLabel, className }: ReturnsProps) {
  const id = useId();
  const [step, setStep] = useState<"items" | "details" | "done">("items");
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [reason, setReason] = useState("size");
  const [refund, setRefund] = useState("original");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const items = order.items.map((item) => ({ item, product: findProduct(item.productId) }));
  const amount = items.filter(({ item }) => selected.has(item.productId)).reduce((total, { item, product }) => total + (product?.price ?? 0) * item.quantity, 0);
  const credit = refund === "credit" ? Math.round(amount * 1.1) : amount;

  const toggle = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const submit = async () => {
    setFailed(false);
    setLoading(true);
    try {
      if (onSubmit) await onSubmit({ orderId: order.id, items: [...selected], reason, refund, note });
      else await new Promise((resolve) => setTimeout(resolve, 700));
      setStep("done");
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section data-slot="returns" aria-label="Return" className={cn("mx-auto flex w-full max-w-2xl flex-col gap-6", className)}>
      <div>
        <p className="text-footnote text-muted-foreground">Order {order.id}</p>
        <h2 className="text-title-lg">Return items</h2>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring.smooth} className="flex flex-col gap-5">
          {step === "items" && (
            <>
              <p className="text-body-sm text-muted-foreground">Choose what you want to return. Returns are free until December 8.</p>
              <ul className="flex flex-col gap-2">
                {items.map(({ item, product }) =>
                  product ? (
                    <li key={item.productId}>
                      <label className={cn("flex cursor-pointer items-center gap-4 rounded-2xl border p-3 transition-colors", selected.has(item.productId) ? "border-primary bg-fenix-blue-3/30" : "border-border hover:bg-accent/40")}>
                        <Checkbox checked={selected.has(item.productId)} onCheckedChange={() => toggle(item.productId)} />
                        <ProductArt icon={product.icon} hue={product.hue} className="size-16 shrink-0 rounded-xl" />
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="truncate text-body-sm font-medium">{product.name}</span>
                          <span className="text-caption text-muted-foreground">{[item.color, item.size].filter(Boolean).join(" · ")}</span>
                        </span>
                        <span className="text-body-sm tabular-nums">{price(product.price * item.quantity)}</span>
                      </label>
                    </li>
                  ) : null,
                )}
              </ul>
              <Button className="self-end" disabled={selected.size === 0} onClick={() => setStep("details")}>
                Continue
              </Button>
            </>
          )}
          {step === "details" && (
            <>
              <div className="flex flex-col gap-1.5">
                <span id={`${id}-reason`} className="text-body-sm font-medium">
                  Reason
                </span>
                <Select items={reasons} value={reason} onValueChange={(value) => setReason(String(value))}>
                  <SelectTrigger aria-labelledby={`${id}-reason`} className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {reasons.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor={`${id}-note`} className="text-body-sm font-medium">
                  Anything else to add?
                </label>
                <Textarea id={`${id}-note`} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Optional" />
              </div>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-body-sm font-medium">How would you like your refund?</legend>
                <RadioGroup value={refund} onValueChange={(value) => setRefund(String(value))} aria-label="Refund method">
                  {[
                    { value: "original", label: "To the original payment method", text: `${price(amount)} in 5–7 business days` },
                    { value: "credit", label: "As store credit", text: `${price(Math.round(amount * 1.1))} right away, with 10% extra` },
                  ].map((option) => (
                    <label key={option.value} className={cn("flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors", refund === option.value ? "border-primary bg-fenix-blue-3/30" : "border-border")}>
                      <RadioGroupItem value={option.value} className="mt-0.5" />
                      <span className="flex flex-col">
                        <span className="text-body-sm font-medium">{option.label}</span>
                        <span className="text-caption text-muted-foreground">{option.text}</span>
                      </span>
                    </label>
                  ))}
                </RadioGroup>
              </fieldset>
              {failed && (
                <p role="alert" className="text-footnote text-danger-text">
                  We couldn&apos;t register your return. Your choices are still here, try again.
                </p>
              )}
              <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                <Button variant="ghost" disabled={loading} onClick={() => setStep("items")}>
                  <ArrowLeft />
                  Back
                </Button>
                <Button loading={loading} onClick={() => void submit()}>
                  Confirm {price(credit)} return
                </Button>
              </div>
            </>
          )}
          {step === "done" && (
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-card px-6 py-10 text-center" role="status">
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring.delight} className="flex size-14 items-center justify-center rounded-2xl bg-success-soft text-success-text">
                <Check className="size-7" aria-hidden="true" />
              </motion.span>
              <h3 className="text-title">Return confirmed</h3>
              <p className="max-w-sm text-body-sm text-muted-foreground">Attach the return label to the package and drop it off at a pickup point within 14 days. We&apos;ll refund {price(credit)} as soon as we receive it.</p>
              {(onPrintLabel || onDownloadLabel) && (
                <div className="flex flex-wrap justify-center gap-2">
                  {onPrintLabel && (
                    <Button onClick={onPrintLabel}>
                      <Printer />
                      Print label
                    </Button>
                  )}
                  {onDownloadLabel && (
                    <Button variant="outline" onClick={onDownloadLabel}>
                      <Download />
                      Download PDF
                    </Button>
                  )}
                </div>
              )}
              <p className="flex items-center gap-2 text-caption text-muted-foreground">
                <PackageOpen className="size-3.5" aria-hidden="true" />
                Use the original box if you still have it
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

export { Returns };
