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
  onOpenWorkspace?: (slug: string) => void;
  className?: string;
};

const sizes: ReadonlyArray<{ value: string; label: string; icon: LucideIcon }> = [
  { value: "solo", label: "Just me", icon: User },
  { value: "2-10", label: "2–10 people", icon: Users },
  { value: "11-50", label: "11–50 people", icon: Building },
  { value: "50+", label: "More than 50", icon: Building },
];

const goals: ReadonlyArray<{ value: string; label: string; icon: LucideIcon }> = [
  { value: "sales", label: "Sell online", icon: ShoppingBag },
  { value: "report", label: "Understand the numbers", icon: BarChart3 },
  { value: "marketing", label: "Do marketing", icon: Megaphone },
  { value: "operations", label: "Organize work", icon: Wrench },
];

const steps = ["Workspace", "Team", "Goals", "Invites"];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32);
}

function OnboardingWizard({ onComplete, onOpenWorkspace, className }: OnboardingWizardProps) {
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
              Step {step + 1} of {steps.length} · {steps[step]}
            </span>
            <span className="text-muted-foreground">{Math.round(((step + 1) / steps.length) * 100)}%</span>
          </div>
          <Progress value={((step + 1) / steps.length) * 100} aria-label="Progress" />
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
                  <h1 className="text-title-lg">What should we call your workspace?</h1>
                  <p className="mt-1 text-body-sm text-muted-foreground">Usually it&apos;s the name of your company or team.</p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${id}-workspace`} className="text-body-sm font-medium">
                    Name
                  </label>
                  <Input id={`${id}-workspace`} autoFocus value={answers.workspace} onChange={(event) => setAnswers({ ...answers, workspace: event.target.value, slug: slugTouched ? answers.slug : slugify(event.target.value) })} placeholder="Atelier Bennett" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${id}-slug`} className="text-body-sm font-medium">
                    URL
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
                  <h1 className="text-title-lg">How many people will use Fenix?</h1>
                  <p className="mt-1 text-body-sm text-muted-foreground">This helps us suggest the right plan.</p>
                </div>
                <div role="radiogroup" aria-label="Team size" className="grid grid-cols-2 gap-3">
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
                  <h1 className="text-title-lg">What do you want to do first?</h1>
                  <p className="mt-1 text-body-sm text-muted-foreground">You can pick more than one.</p>
                </div>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Goals">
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
                  <h1 className="text-title-lg">Invite your team</h1>
                  <p className="mt-1 text-body-sm text-muted-foreground">You can also do this later from settings.</p>
                </div>
                <div className="flex gap-2">
                  <label htmlFor={`${id}-invite`} className="sr-only">
                    Teammate email
                  </label>
                  <Input id={`${id}-invite`} type="email" value={email} onChange={(event) => setEmail(event.target.value)} onKeyDown={(event) => event.key === "Enter" && (event.preventDefault(), addInvite())} placeholder="teammate@company.com" />
                  <Button variant="outline" onClick={addInvite}>
                    Add
                  </Button>
                </div>
                <ul className="flex flex-wrap gap-2">
                  <AnimatePresence initial={false}>
                    {answers.invites.map((invite) => (
                      <motion.li key={invite} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={spring.snappy} className="inline-flex items-center gap-1.5 rounded-full bg-muted py-1 pl-3 pr-1 text-body-sm">
                        {invite}
                        <button type="button" aria-label={`Remove ${invite}`} onClick={() => setAnswers({ ...answers, invites: answers.invites.filter((item) => item !== invite) })} className="flex size-6 items-center justify-center rounded-full hover:bg-background">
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
                <h1 className="text-title-lg">{answers.workspace || "Your workspace"} is ready</h1>
                <p className="max-w-sm text-body-sm text-muted-foreground">
                  {answers.invites.length > 0 ? `We invited ${answers.invites.length} ${answers.invites.length === 1 ? "person" : "people"}. ` : ""}We put together a checklist to help you get started.
                </p>
                {onOpenWorkspace && (
                  <Button size="lg" onClick={() => onOpenWorkspace(answers.slug)}>
                    Go to workspace
                    <ArrowRight />
                  </Button>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      {!done && (
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => go(step - 1)} disabled={step === 0}>
            <ArrowLeft />
            Back
          </Button>
          <div className="flex gap-2">
            {step === 3 && (
              <Button variant="ghost" onClick={() => go(step + 1)}>
                Skip
              </Button>
            )}
            <Button onClick={() => go(step + 1)} disabled={!canContinue}>
              {step === 3 ? "Finish" : "Continue"}
              <ArrowRight />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export { OnboardingWizard };
