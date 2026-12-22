"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cookie } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/registry/fenix-ui/ui/dialog";
import { Switch } from "@/registry/fenix-ui/ui/switch";

type ConsentCategory = { id: string; title: string; text: string; required?: boolean };

type Consent = Record<string, boolean>;

type CookieBannerProps = {
  categories?: ReadonlyArray<ConsentCategory>;
  storageKey?: string | null;
  placement?: "fixed" | "inline";
  policyHref?: string;
  forceOpen?: number;
  onChange?: (consent: Consent) => void;
  className?: string;
};

const defaultCategories: ReadonlyArray<ConsentCategory> = [
  { id: "necessary", title: "Necessary", text: "Needed for the site to work, like sign-in and your cart.", required: true },
  { id: "analytics", title: "Analytics", text: "Help us understand which pages are useful, anonymously." },
  { id: "marketing", title: "Marketing", text: "Show relevant offers on other sites." },
];

function CookieBanner({ categories = defaultCategories, storageKey = "fenix-consent", placement = "fixed", policyHref = "#", forceOpen = 0, onChange, className }: CookieBannerProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [consent, setConsent] = useState<Consent>(() => Object.fromEntries(categories.map((category) => [category.id, Boolean(category.required)])));

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = storageKey ? window.localStorage.getItem(storageKey) : null;
    } catch {
      stored = null;
    }
    setVisible(forceOpen > 0 || stored === null);
  }, [storageKey, forceOpen]);

  const save = (next: Consent) => {
    setConsent(next);
    try {
      if (storageKey) window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      setVisible(false);
    }
    onChange?.(next);
    setCustomize(false);
    setVisible(false);
  };

  const all = (value: boolean) => Object.fromEntries(categories.map((category) => [category.id, category.required ? true : value]));

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            role="region"
            aria-label="Cookie consent"
            data-slot="cookie-banner"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={spring.sheet}
            data-material="frosted-thick"
            className={cn("z-[var(--fenix-z-toast)] flex w-[min(26rem,calc(100vw-2rem))] flex-col gap-4 rounded-3xl p-5 shadow-xl", placement === "fixed" ? "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4" : "relative", className)}
          >
            <div className="flex gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-fenix-amber-3 text-fenix-amber-11">
                <Cookie className="size-5" aria-hidden="true" />
              </span>
              <p className="text-body-sm">
                We use cookies to run the site and, if you agree, for analytics and marketing.{" "}
                <a href={policyHref} className="font-medium underline underline-offset-4">
                  Cookie policy
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => save(all(true))} className="flex-1">
                Accept all
              </Button>
              <Button size="sm" variant="outline" onClick={() => save(all(false))} className="flex-1">
                Decline
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setCustomize(true)} className="w-full">
                Customize
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Dialog open={customize} onOpenChange={setCustomize}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Cookie preferences</DialogTitle>
            <DialogDescription>Choose what to turn on. You can change your mind anytime from the link at the bottom of the page.</DialogDescription>
          </DialogHeader>
          <ul className="flex flex-col divide-y divide-border">
            {categories.map((category) => (
              <li key={category.id} className="flex items-start justify-between gap-4 py-4">
                <span className="flex flex-col gap-1">
                  <span id={`${id}-${category.id}`} className="text-body-sm font-medium">
                    {category.title}
                    {category.required && <span className="ml-2 text-caption text-muted-foreground">always on</span>}
                  </span>
                  <span className="text-footnote text-muted-foreground">{category.text}</span>
                </span>
                <Switch
                  aria-labelledby={`${id}-${category.id}`}
                  checked={consent[category.id] ?? false}
                  disabled={category.required}
                  onCheckedChange={(checked) => setConsent((current) => ({ ...current, [category.id]: checked }))}
                />
              </li>
            ))}
          </ul>
          <DialogFooter>
            <Button variant="outline" onClick={() => save(all(false))}>
              Decline all
            </Button>
            <Button onClick={() => save(consent)}>Save preferences</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export { CookieBanner };
export type { Consent };
