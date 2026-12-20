"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Check, Delete, Fingerprint, Search, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { fireConfetti } from "@/registry/fenix-ui/effects/confetti";
import { contacts as demo, maskIban, money, type Contact } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";

type SendResult = { error: string } | void;

type SendMoneyProps = {
  contacts?: ReadonlyArray<Contact>;
  balance?: number;
  onSend?: (transfer: { contact: Contact; amount: number; note: string }) => Promise<SendResult> | SendResult;
  onAddContact?: () => void;
  className?: string;
};

function Initials({ contact, className }: { contact: Contact; className?: string }) {
  const letters = contact.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
  return (
    <span aria-hidden="true" className={cn("flex size-12 shrink-0 items-center justify-center rounded-full text-body-sm font-semibold bg-[oklch(0.94_0.04_var(--hue))] text-[oklch(0.5_0.15_var(--hue))] dark:bg-[oklch(0.3_0.07_var(--hue))] dark:text-[oklch(0.82_0.12_var(--hue))]", className)} style={{ "--hue": contact.hue } as CSSProperties}>
      {letters}
    </span>
  );
}

function HoldButton({ label, onConfirm, disabled }: { label: string; onConfirm: () => void; disabled?: boolean }) {
  const reduce = useReducedMotion();
  const [holding, setHolding] = useState(false);
  const timer = useRef<number | null>(null);
  const duration = reduce ? 0.4 : 1.1;

  const start = () => {
    if (disabled) return;
    setHolding(true);
    timer.current = window.setTimeout(() => {
      setHolding(false);
      onConfirm();
    }, duration * 1000);
  };
  const stop = () => {
    setHolding(false);
    if (timer.current) window.clearTimeout(timer.current);
  };

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onKeyDown={(event) => {
        if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
          event.preventDefault();
          start();
        }
      }}
      onKeyUp={(event) => (event.key === "Enter" || event.key === " ") && stop()}
      className="relative h-14 w-full touch-none select-none overflow-hidden rounded-2xl bg-primary font-medium text-primary-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
    >
      <motion.span aria-hidden="true" className="absolute inset-y-0 left-0 bg-white/25" initial={false} animate={{ width: holding ? "100%" : "0%" }} transition={holding ? { duration, ease: "linear" } : spring.snappy} />
      <span className="relative flex items-center justify-center gap-2">
        <Fingerprint className="size-5" aria-hidden="true" />
        {holding ? "Keep holding…" : label}
      </span>
    </button>
  );
}

function SendMoney({ contacts = demo, balance = 8432.17, onSend, onAddContact, className }: SendMoneyProps) {
  const id = useId();
  const [step, setStep] = useState<"contact" | "amount" | "review" | "done">("contact");
  const [query, setQuery] = useState("");
  const [contact, setContact] = useState<Contact | null>(null);
  const [digits, setDigits] = useState("");
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const amount = Number(digits || "0") / 100;
  const over = amount > balance;
  const visible = contacts.filter((item) => `${item.name} ${item.iban}`.toLowerCase().includes(query.trim().toLowerCase()));

  const press = (key: string) => {
    if (key === "back") return setDigits((current) => current.slice(0, -1));
    setDigits((current) => (current.length >= 8 || (current === "" && key === "0") ? current : current + key));
  };

  const confirm = async () => {
    if (!contact) return;
    setError(null);
    setSending(true);
    try {
      const result = onSend ? await onSend({ contact, amount, note }) : await new Promise<void>((resolve) => setTimeout(resolve, 700));
      if (result) {
        setError(result.error);
        return;
      }
      setStep("done");
      fireConfetti({ particleCount: 90, spread: 70, origin: { y: 0.7 } });
    } catch {
      setError("We couldn't confirm the transfer. Check your transactions before you try again.");
    } finally {
      setSending(false);
    }
  };

  const back = () => {
    setError(null);
    setStep(step === "review" ? "amount" : "contact");
  };

  const reset = () => {
    setStep("contact");
    setContact(null);
    setDigits("");
    setNote("");
  };

  return (
    <section data-slot="send-money" aria-label="Send money" className={cn("mx-auto flex w-full max-w-md flex-col overflow-hidden rounded-[2rem] border border-border bg-card", className)}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        {step !== "contact" && step !== "done" && (
          <Button variant="ghost" size="icon-sm" aria-label="Back" disabled={sending} onClick={back}>
            <ArrowLeft />
          </Button>
        )}
        <h2 className="text-body font-medium">{step === "contact" ? "Who are you sending to?" : step === "amount" ? "How much?" : step === "review" ? "Review and confirm" : "Done"}</h2>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={spring.smooth} className="flex flex-col gap-4 p-4">
          {step === "contact" && (
            <>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name or IBAN" aria-label="Search contacts" className="pl-9" />
              </div>
              {!query && (
                <ul className="flex gap-3 overflow-x-auto pb-1" aria-label="Recent">
                  {contacts
                    .filter((item) => item.recent)
                    .map((item) => (
                      <li key={item.id}>
                        <button type="button" onClick={() => { setContact(item); setStep("amount"); }} className="flex w-16 flex-col items-center gap-1.5 text-caption outline-none focus-visible:underline">
                          <Initials contact={item} className="size-14" />
                          <span className="w-full truncate text-center">{item.name.split(" ")[0]}</span>
                        </button>
                      </li>
                    ))}
                  {onAddContact && (
                    <li>
                      <button type="button" onClick={onAddContact} className="flex w-16 flex-col items-center gap-1.5 text-caption text-muted-foreground outline-none focus-visible:underline">
                        <span className="flex size-14 items-center justify-center rounded-full border-2 border-dashed border-border">
                          <UserPlus className="size-5" aria-hidden="true" />
                        </span>
                        New
                      </button>
                    </li>
                  )}
                </ul>
              )}
              <ul className="flex flex-col">
                {visible.map((item) => (
                  <li key={item.id}>
                    <button type="button" onClick={() => { setContact(item); setStep("amount"); }} className="flex w-full items-center gap-3 rounded-2xl p-2 text-left outline-none transition-colors hover:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring/50">
                      <Initials contact={item} className="size-10" />
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate text-body-sm font-medium">{item.name}</span>
                        <span className="font-mono text-caption text-muted-foreground">{maskIban(item.iban)}</span>
                      </span>
                    </button>
                  </li>
                ))}
                {visible.length === 0 && <li className="py-6 text-center text-body-sm text-muted-foreground">No contacts found.</li>}
              </ul>
            </>
          )}
          {step === "amount" && contact && (
            <>
              <div className="flex items-center gap-3">
                <Initials contact={contact} className="size-10" />
                <span className="flex flex-col">
                  <span className="text-body-sm font-medium">{contact.name}</span>
                  <span className="font-mono text-caption text-muted-foreground">{maskIban(contact.iban)}</span>
                </span>
              </div>
              <input
                id={`${id}-amount`}
                type="text"
                inputMode="numeric"
                aria-label="Amount, in cents"
                value={digits}
                onChange={(event) => setDigits(event.target.value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 8))}
                className="peer sr-only"
              />
              <label htmlFor={`${id}-amount`} className="flex cursor-text flex-col items-center gap-1 rounded-2xl py-4 peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50">
                <motion.span key={digits} initial={{ scale: 0.96 }} animate={{ scale: 1 }} transition={spring.snappy} aria-live="polite" className={cn("text-display tabular-nums tracking-tight", over ? "text-danger-text" : amount === 0 && "text-muted-foreground")}>
                  {money(amount)}
                </motion.span>
                <span className={cn("text-footnote", over ? "text-danger-text" : "text-muted-foreground")}>{over ? "Insufficient balance" : `${money(balance)} available`}</span>
              </label>
              <div className="grid grid-cols-3 gap-2" aria-hidden="true">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "00", "0", "back"].map((key) => (
                  <button key={key} type="button" tabIndex={-1} onClick={() => (key === "00" ? (press("0"), press("0")) : press(key))} className="flex h-14 items-center justify-center rounded-2xl text-title-sm tabular-nums transition-colors hover:bg-accent active:scale-95">
                    {key === "back" ? <Delete className="size-5" /> : key}
                  </button>
                ))}
              </div>
              <Input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Memo (optional)" aria-label="Memo" maxLength={140} />
              <Button size="lg" disabled={amount === 0 || over} onClick={() => setStep("review")}>
                Continue
              </Button>
            </>
          )}
          {step === "review" && contact && (
            <>
              <div className="flex flex-col items-center gap-2 py-2 text-center">
                <Initials contact={contact} className="size-16 text-body" />
                <p className="text-body-sm text-muted-foreground">You&apos;re sending to {contact.name}</p>
                <p className="text-display-sm tabular-nums tracking-tight">{money(amount)}</p>
              </div>
              <dl className="divide-y divide-border rounded-2xl border border-border text-body-sm">
                {[
                  ["IBAN", contact.iban],
                  ["Memo", note || "—"],
                  ["Fees", "Free"],
                  ["Arrives", "Instantly"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className={cn("text-right", label === "IBAN" && "font-mono text-caption")}>{value}</dd>
                  </div>
                ))}
              </dl>
              {error && (
                <p role="alert" className="text-center text-footnote text-danger-text">
                  {error}
                </p>
              )}
              <HoldButton label={sending ? "Sending…" : `Hold to send ${money(amount)}`} onConfirm={() => void confirm()} disabled={sending} />
            </>
          )}
          {step === "done" && contact && (
            <div className="flex flex-col items-center gap-3 py-6 text-center" role="status">
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring.delight} className="flex size-16 items-center justify-center rounded-full bg-success-soft text-success-text">
                <Check className="size-8" aria-hidden="true" />
              </motion.span>
              <p className="text-title-sm">{money(amount)} sent</p>
              <p className="text-body-sm text-muted-foreground">{contact.name} receives it instantly. We&apos;ll email you the receipt.</p>
              <Button variant="outline" onClick={reset}>
                New transfer
              </Button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

export { SendMoney };
