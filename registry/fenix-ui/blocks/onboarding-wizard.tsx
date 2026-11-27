"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, ArrowRight, BarChart3, Building, Check, Megaphone, PartyPopper, ShoppingBag, User, Users, Wrench, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { fireConfetti } from "@/registry/fenix-ui/effects/confetti";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Progress } from "@/registry/fenix-ui/ui/progress";

type Answers = { workspace: string; slug: string; size: string; goals: ReadonlyArray<string>; invites: ReadonlyArray<string> };

type OnboardingWizardProps = {
  onComplete?: (answers: Answers) => void;
  className?: string;
};

const sizes: ReadonlyArray<{ value: string; label: string; icon: LucideIcon }> = [
  { value: "solo", label: "Solo io", icon: User },
  { value: "2-10", label: "2–10 persone", icon: Users },
  { value: "11-50", label: "11–50 persone", icon: Building },
  { value: "50+", label: "Più di 50", icon: Building },
];

const goals: ReadonlyArray<{ value: string; label: string; icon: LucideIcon }> = [
  { value: "vendite", label: "Vendere online", icon: ShoppingBag },
  { value: "report", label: "Capire i numeri", icon: BarChart3 },
  { value: "marketing", label: "Fare marketing", icon: Megaphone },
  { value: "operazioni", label: "Organizzare il lavoro", icon: Wrench },
];

const steps = ["Workspace", "Team", "Obiettivi", "Inviti"];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32);
}

function OnboardingWizard({ onComplete, className }: OnboardingWizardProps) {
  const id = useId();
  const [[step, direction], setStep] = useState<[number, number]>([0, 1]);
  const [answers, setAnswers] = useState<Answers>({ workspace: "", slug: "", size: "", goals: [], invites: [] });
  const [slugTouched, setSlugTouched] = useState(false);
  const [email, setEmail] = useState("");
  const done = step === steps.length;

  const canContinue = [answers.workspace.trim().length > 1 && /^[a-z0-9-]{3,}$/.test(answers.slug), answers.size !== "", answers.goals.length > 0, true][step] ?? true;

  const go = (next: number) => {
    setStep([next, next > step ? 1 : -1]);
    if (next === steps.length) {
      fireConfetti({ particleCount: 120, spread: 90, origin: { y: 0.4 } });
      onComplete?.(answers);
    }
  };

  const addInvite = () => {
    const value = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || answers.invites.includes(value)) return;
    setAnswers({ ...answers, invites: [...answers.invites, value] });
    setEmail("");
  };

  return (
    <div data-slot="onboarding-wizard" className={cn("mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-10", className)}>
      {!done && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-footnote">
            <span className="font-medium">
              Passo {step + 1} di {steps.length} · {steps[step]}
            </span>
            <span className="text-muted-foreground">{Math.round(((step + 1) / steps.length) * 100)}%</span>
          </div>
          <Progress value={((step + 1) / steps.length) * 100} aria-label="Avanzamento" />
        </div>
      )}
      <div className="relative min-h-80 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={{ enter: (dir: number) => ({ opacity: 0, x: dir * 48 }), center: { opacity: 1, x: 0 }, exit: (dir: number) => ({ opacity: 0, x: dir * -48 }) }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={spring.smooth}
            className="flex flex-col gap-6"
          >
            {step === 0 && (
              <>
                <div>
                  <h1 className="text-title-lg">Come si chiama il tuo workspace?</h1>
                  <p className="mt-1 text-body-sm text-muted-foreground">Di solito è il nome dell&apos;azienda o del team.</p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${id}-workspace`} className="text-body-sm font-medium">
                    Nome
                  </label>
                  <Input id={`${id}-workspace`} autoFocus value={answers.workspace} onChange={(event) => setAnswers({ ...answers, workspace: event.target.value, slug: slugTouched ? answers.slug : slugify(event.target.value) })} placeholder="Bottega Bellini" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${id}-slug`} className="text-body-sm font-medium">
                    Indirizzo
                  </label>
                  <div className="flex">
                    <span className="flex items-center rounded-l-lg border border-r-0 border-border bg-muted px-3 text-body-sm text-muted-foreground">fenix.app/</span>
                    <Input id={`${id}-slug`} value={answers.slug} onChange={(event) => { setSlugTouched(true); setAnswers({ ...answers, slug: slugify(event.target.value) }); }} className="rounded-l-none font-mono" />
                  </div>
                </div>
              </>
            )}
            {step === 1 && (
              <>
                <div>
                  <h1 className="text-title-lg">Quante persone useranno Fenix?</h1>
                  <p className="mt-1 text-body-sm text-muted-foreground">Ci serve per suggerirti il piano giusto.</p>
                </div>
                <div role="radiogroup" aria-label="Dimensione del team" className="grid grid-cols-2 gap-3">
                  {sizes.map((option) => {
                    const selected = answers.size === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setAnswers({ ...answers, size: option.value })}
                        className={cn("flex flex-col items-start gap-3 rounded-2xl border p-4 text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", selected ? "border-primary bg-fenix-blue-3/40" : "border-border hover:bg-accent/40")}
                      >
                        <option.icon className={cn("size-5", selected ? "text-primary" : "text-muted-foreground")} aria-hidden="true" />
                        <span className="text-body-sm font-medium">{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div>
                  <h1 className="text-title-lg">Cosa vuoi fare per primo?</h1>
                  <p className="mt-1 text-body-sm text-muted-foreground">Puoi sceglierne più di uno.</p>
                </div>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Obiettivi">
                  {goals.map((goal) => {
                    const selected = answers.goals.includes(goal.value);
                    return (
                      <button
                        key={goal.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setAnswers({ ...answers, goals: selected ? answers.goals.filter((item) => item !== goal.value) : [...answers.goals, goal.value] })}
                        className={cn("inline-flex items-center gap-2 rounded-full border px-4 py-2 text-body-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", selected ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent")}
                      >
                        {selected ? <Check className="size-4" aria-hidden="true" /> : <goal.icon className="size-4" aria-hidden="true" />}
                        {goal.label}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            {step === 3 && (
              <>
                <div>
                  <h1 className="text-title-lg">Invita il tuo team</h1>
                  <p className="mt-1 text-body-sm text-muted-foreground">Puoi farlo anche dopo dalle impostazioni.</p>
                </div>
                <div className="flex gap-2">
                  <label htmlFor={`${id}-invite`} className="sr-only">
                    Email del collega
                  </label>
                  <Input id={`${id}-invite`} type="email" value={email} onChange={(event) => setEmail(event.target.value)} onKeyDown={(event) => event.key === "Enter" && (event.preventDefault(), addInvite())} placeholder="collega@azienda.it" />
                  <Button variant="outline" onClick={addInvite}>
                    Aggiungi
                  </Button>
                </div>
                <ul className="flex flex-wrap gap-2">
                  <AnimatePresence initial={false}>
                    {answers.invites.map((invite) => (
                      <motion.li key={invite} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={spring.snappy} className="inline-flex items-center gap-1.5 rounded-full bg-muted py-1 pl-3 pr-1 text-body-sm">
                        {invite}
                        <button type="button" aria-label={`Rimuovi ${invite}`} onClick={() => setAnswers({ ...answers, invites: answers.invites.filter((item) => item !== invite) })} className="flex size-6 items-center justify-center rounded-full hover:bg-background">
                          <X className="size-3.5" />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </>
            )}
            {done && (
              <div className="flex flex-col items-center gap-4 py-6 text-center" role="status">
                <motion.span initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ ...spring.delight, delay: 0.1 }} className="flex size-16 items-center justify-center rounded-3xl bg-fenix-blue-3 text-fenix-blue-11">
                  <PartyPopper className="size-7" aria-hidden="true" />
                </motion.span>
                <h1 className="text-title-lg">{answers.workspace || "Il tuo workspace"} è pronto</h1>
                <p className="max-w-sm text-body-sm text-muted-foreground">
                  {answers.invites.length > 0 ? `Abbiamo invitato ${answers.invites.length} ${answers.invites.length === 1 ? "persona" : "persone"}. ` : ""}Ti abbiamo preparato una checklist per i primi passi.
                </p>
                <Button size="lg">
                  Vai al workspace
                  <ArrowRight />
                </Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      {!done && (
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => go(step - 1)} disabled={step === 0}>
            <ArrowLeft />
            Indietro
          </Button>
          <div className="flex gap-2">
            {step === 3 && (
              <Button variant="ghost" onClick={() => go(step + 1)}>
                Salta
              </Button>
            )}
            <Button onClick={() => go(step + 1)} disabled={!canContinue}>
              {step === 3 ? "Fine" : "Continua"}
              <ArrowRight />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export { OnboardingWizard };
