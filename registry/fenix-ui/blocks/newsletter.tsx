"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";

type NewsletterProps = {
  title?: string;
  description?: string;
  note?: string;
  onSubscribe?: (email: string) => Promise<void> | void;
  className?: string;
};

function Newsletter({
  title = "Una mail al mese, solo cose utili",
  description = "Novità del prodotto, guide pratiche e un caso studio. Niente spam, promesso.",
  note = "Puoi disiscriverti con un clic. Leggi l'informativa sulla privacy.",
  onSubscribe,
  className,
}: NewsletterProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Controlla l'indirizzo email.");
      return;
    }
    setError(null);
    setState("loading");
    try {
      if (onSubscribe) await onSubscribe(email);
      else await new Promise((resolve) => setTimeout(resolve, 600));
      setState("done");
    } catch {
      setState("idle");
      setError("Iscrizione non riuscita, riprova.");
    }
  };

  return (
    <section data-slot="newsletter" className={cn("py-20", className)}>
      <BlockContainer>
        <div className="grid items-center gap-8 rounded-[2rem] border border-border bg-card p-8 sm:p-12 lg:grid-cols-2">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-fenix-blue-3 text-fenix-blue-11">
              <Mail className="size-5" />
            </span>
            <div>
              <h2 className="text-title-lg text-balance">{title}</h2>
              <p className="mt-2 text-body text-muted-foreground">{description}</p>
            </div>
          </div>
          <div className="min-h-24">
            <AnimatePresence mode="wait" initial={false}>
              {state === "done" ? (
                <motion.p key="done" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={spring.delight} className="flex items-center gap-3 text-body font-medium">
                  <PartyPopper className="size-5 text-primary" aria-hidden="true" />
                  Fatto! Controlla la posta per confermare l'iscrizione.
                </motion.p>
              ) : (
                <motion.form key="form" exit={{ opacity: 0, y: -8 }} transition={spring.snappy} onSubmit={submit} noValidate className="flex flex-col gap-2">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <label htmlFor={`${id}-email`} className="sr-only">
                      Email
                    </label>
                    <Input id={`${id}-email`} type="email" autoComplete="email" placeholder="nome@azienda.it" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={error ? true : undefined} aria-describedby={`${id}-note`} className="h-11" />
                    <Button type="submit" size="lg" loading={state === "loading"}>
                      Iscriviti
                    </Button>
                  </div>
                  <p id={`${id}-note`} className={cn("text-footnote", error ? "text-danger-text" : "text-muted-foreground")}>
                    {error ?? note}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </BlockContainer>
    </section>
  );
}

export { Newsletter };
