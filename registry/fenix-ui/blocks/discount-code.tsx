"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Tag, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";

type Discount = { code: string; label: string; percent?: number; freeShipping?: boolean };

type DiscountCodeProps = {
  validate?: (code: string) => Promise<Discount | null> | Discount | null;
  value?: Discount | null;
  onChange?: (discount: Discount | null) => void;
  className?: string;
};

const demoCodes: Record<string, Discount> = {
  BENVENUTO15: { code: "BENVENUTO15", label: "−15% sul totale", percent: 15 },
  SPEDIZIONE: { code: "SPEDIZIONE", label: "Spedizione gratuita", freeShipping: true },
};

function DiscountCode({ validate, value, onChange, className }: DiscountCodeProps) {
  const id = useId();
  const [code, setCode] = useState("");
  const [internal, setInternal] = useState<Discount | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [attempt, setAttempt] = useState(0);
  const applied = value === undefined ? internal : value;

  const set = (discount: Discount | null) => {
    if (value === undefined) setInternal(discount);
    onChange?.(discount);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (!normalized) return;
    setState("loading");
    const result = validate ? await validate(normalized) : await new Promise<Discount | null>((resolve) => setTimeout(() => resolve(demoCodes[normalized] ?? null), 500));
    if (result) {
      set(result);
      setCode("");
      setState("idle");
    } else {
      setState("error");
      setAttempt((current) => current + 1);
    }
  };

  return (
    <div data-slot="discount-code" className={cn("flex flex-col gap-2", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        {applied ? (
          <motion.div key="applied" initial={{ opacity: 0, scale: 0.9, y: 4 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={spring.delight} className="flex items-center gap-3 rounded-xl border border-dashed border-fenix-green-6 bg-success-soft px-3 py-2" role="status">
            <Tag className="size-4 text-success-text" aria-hidden="true" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-mono text-body-sm font-semibold text-success-text">{applied.code}</span>
              <span className="text-caption text-success-text/80">{applied.label}</span>
            </span>
            <Button variant="ghost" size="icon-sm" aria-label={`Rimuovi il codice ${applied.code}`} onClick={() => set(null)}>
              <X />
            </Button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-code`} className="text-body-sm font-medium">
              Codice sconto
            </label>
            <motion.div key={attempt} animate={state === "error" ? { x: [0, -8, 8, -4, 4, 0] } : { x: 0 }} transition={{ duration: 0.4 }} className="flex gap-2">
              <Input
                id={`${id}-code`}
                value={code}
                onChange={(event) => {
                  setCode(event.target.value);
                  if (state === "error") setState("idle");
                }}
                placeholder="Es. BENVENUTO15"
                autoComplete="off"
                aria-invalid={state === "error" || undefined}
                aria-describedby={state === "error" ? `${id}-error` : undefined}
                className="font-mono uppercase placeholder:normal-case"
              />
              <Button type="submit" variant="outline" loading={state === "loading"} disabled={!code.trim()}>
                Applica
              </Button>
            </motion.div>
            {state === "error" && (
              <p id={`${id}-error`} role="alert" className="text-footnote text-danger-text">
                Codice non valido o scaduto.
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export { DiscountCode };
export type { Discount };
