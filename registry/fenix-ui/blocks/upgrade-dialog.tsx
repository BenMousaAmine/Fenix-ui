"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Check, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";
import { fireConfetti } from "@/registry/fenix-ui/effects/confetti";
import { plans as demo, type Plan } from "@/registry/fenix-ui/blocks/saas-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/registry/fenix-ui/ui/dialog";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type UpgradeResult = { error: string } | void;

type UpgradeDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  current?: Plan["id"];
  reason?: string;
  seats?: number;
  plans?: ReadonlyArray<Plan>;
  onUpgrade?: (plan: Plan["id"], billing: "monthly" | "yearly") => Promise<UpgradeResult> | UpgradeResult;
};

const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: value % 1 ? 2 : 0, minimumFractionDigits: value % 1 ? 2 : 0, useGrouping: "always" }).format(value);

function UpgradeDialog({ open, onOpenChange, current = "pro", reason, seats = 12, plans = demo, onUpgrade }: UpgradeDialogProps) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
  const [choice, setChoice] = useState<Plan["id"] | null>(null);
  const [step, setStep] = useState<"plans" | "confirm" | "done">("plans");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const picked = plans.find((plan) => plan.id === choice);
  const order = plans.map((plan) => plan.id);

  useEffect(() => {
    if (!open) return;
    setStep("plans");
    setChoice(null);
    setError(null);
  }, [open]);

  const price = (plan: Plan) => (billing === "yearly" ? plan.yearly : plan.monthly);
  const total = picked ? price(picked) * seats * (billing === "yearly" ? 12 : 1) : 0;
  const credit = current === "free" ? 0 : 86.4;

  const confirm = async () => {
    if (!picked) return;
    setError(null);
    setLoading(true);
    try {
      const result = onUpgrade ? await onUpgrade(picked.id, billing) : await new Promise<void>((resolve) => setTimeout(resolve, 800));
      if (result) {
        setError(result.error);
        return;
      }
      setStep("done");
      fireConfetti({ particleCount: 80, origin: { y: 0.6 } });
    } catch {
      setError("We couldn't confirm the upgrade. Check your plan in settings before you try again.");
    } finally {
      setLoading(false);
    }
  };

  const backToPlans = () => {
    setError(null);
    setStep("plans");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[calc(100%-2rem)] gap-0 overflow-hidden p-0 sm:max-w-3xl">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring.smooth} className="flex max-h-[85vh] flex-col gap-5 overflow-y-auto p-6">
            {step === "plans" && (
              <>
                <div className="flex flex-col gap-1 pr-8">
                  <DialogTitle className="text-title">Upgrade your plan</DialogTitle>
                  <DialogDescription>{reason ?? "More storage, more automations and priority support for the whole team."}</DialogDescription>
                </div>
                <SegmentedControl value={billing} onValueChange={setBilling} size="sm" aria-label="Billing" className="w-fit">
                  <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
                  <SegmentedControlItem value="yearly">
                    Yearly <span className="ml-1 rounded-full bg-success-soft px-1.5 text-[10px] font-semibold text-success-text">−17%</span>
                  </SegmentedControlItem>
                </SegmentedControl>
                <div role="radiogroup" aria-label="Plans" className="grid gap-3 md:grid-cols-3">
                  {plans.map((plan) => {
                    const isCurrent = plan.id === current;
                    const lower = order.indexOf(plan.id) < order.indexOf(current);
                    const selected = choice === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        disabled={isCurrent || lower}
                        onClick={() => setChoice(plan.id)}
                        className={cn("relative flex flex-col gap-3 rounded-2xl border p-4 text-left outline-none transition-[border-color,box-shadow] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed", selected ? "border-primary ring-1 ring-primary" : "border-border hover:border-fenix-gray-8", (isCurrent || lower) && "opacity-60")}
                      >
                        {plan.popular && !isCurrent && <span className="absolute -top-2.5 right-3 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">Most popular</span>}
                        <span className="flex items-center justify-between">
                          <span className="text-body font-semibold">{plan.name}</span>
                          {isCurrent && <span className="rounded-full bg-muted px-2 py-0.5 text-caption">Current</span>}
                        </span>
                        <span className="flex items-baseline gap-1">
                          <AnimatePresence mode="popLayout" initial={false}>
                            <motion.span key={`${plan.id}-${billing}`} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={spring.snappy} className="text-title-lg tabular-nums">
                              {money(price(plan))}
                            </motion.span>
                          </AnimatePresence>
                          <span className="text-caption text-muted-foreground">per seat / month</span>
                        </span>
                        <span className="text-footnote text-muted-foreground">{plan.description}</span>
                        <ul className="flex flex-col gap-1.5 text-footnote">
                          {plan.features.map((feature) => (
                            <li key={feature} className="flex gap-2">
                              <Check className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="ghost" onClick={() => onOpenChange(false)}>
                    Not now
                  </Button>
                  <Button disabled={!picked} onClick={() => setStep("confirm")}>
                    Continue
                  </Button>
                </div>
              </>
            )}
            {step === "confirm" && picked && (
              <>
                <div className="flex flex-col gap-1">
                  <DialogTitle className="text-title">Confirm the {picked.name} plan</DialogTitle>
                  <DialogDescription>{credit > 0 ? "Your new plan starts right away. We'll credit the unused days of your current plan." : "Your new plan starts right away and renews automatically."}</DialogDescription>
                </div>
                <dl className="flex flex-col gap-2 rounded-2xl border border-border p-4 text-body-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Plan</dt>
                    <dd>
                      {picked.name}, {billing}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Seats</dt>
                    <dd className="tabular-nums">
                      {seats} × {money(price(picked))}
                      {billing === "yearly" ? " × 12 months" : ""}
                    </dd>
                  </div>
                  {credit > 0 && (
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Current plan credit</dt>
                      <dd className="tabular-nums text-success-text">−{money(credit)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-border pt-2 font-medium">
                    <dt>Due today</dt>
                    <dd className="tabular-nums">{money(Math.max(0, Math.round((total - credit) * 100) / 100))}</dd>
                  </div>
                </dl>
                <p className="text-caption text-muted-foreground">Charged to the Visa ending in 4242. You can switch back anytime in settings.</p>
                {error && (
                  <p role="alert" className="text-footnote text-danger-text">
                    {error}
                  </p>
                )}
                <div className="flex justify-between gap-2">
                  <Button variant="ghost" disabled={loading} onClick={backToPlans}>
                    <ArrowLeft />
                    Back
                  </Button>
                  <Button loading={loading} onClick={() => void confirm()}>
                    Upgrade to {picked.name}
                  </Button>
                </div>
              </>
            )}
            {step === "done" && picked && (
              <div className="flex flex-col items-center gap-3 py-6 text-center" role="status">
                <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={spring.delight} className="flex size-14 items-center justify-center rounded-2xl bg-success-soft text-success-text">
                  <PartyPopper className="size-7" aria-hidden="true" />
                </motion.span>
                <DialogTitle className="text-title">Welcome to {picked.name}</DialogTitle>
                <DialogDescription>Your new limits are already active across the workspace.</DialogDescription>
                <Button onClick={() => onOpenChange(false)}>Back to work</Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}

export { UpgradeDialog };
