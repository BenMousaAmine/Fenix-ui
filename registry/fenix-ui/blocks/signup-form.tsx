"use client";

import { useId, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { Check, Eye, EyeOff, MailCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { AuthHeading } from "@/registry/fenix-ui/blocks/auth-layout";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Input } from "@/registry/fenix-ui/ui/input";

type SignupFormProps = {
  onSignup?: (data: { name: string; email: string; password: string }) => Promise<void> | void;
  loginHref?: string;
  termsHref?: string;
  privacyHref?: string;
  className?: string;
};

const rules = [
  { id: "length", label: "At least 12 characters", test: (value: string) => value.length >= 12 },
  { id: "case", label: "Upper and lowercase letters", test: (value: string) => /[A-Z]/.test(value) && /[a-z]/.test(value) },
  { id: "number", label: "At least one number", test: (value: string) => /\d/.test(value) },
  { id: "symbol", label: "At least one symbol", test: (value: string) => /[^A-Za-z0-9]/.test(value) },
];

function SignupForm({ onSignup, loginHref = "#", termsHref = "#", privacyHref = "#", className }: SignupFormProps) {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [terms, setTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "done" | "failed">("idle");
  const passed = rules.filter((rule) => rule.test(password)).length;
  const valid = name.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && passed === rules.length && terms;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (!valid) return;
    setState("loading");
    try {
      if (onSignup) await onSignup({ name, email, password });
      else await new Promise((resolve) => setTimeout(resolve, 800));
      setState("done");
    } catch {
      setState("failed");
    }
  };

  if (state === "done") {
    return (
      <motion.div data-slot="signup-form" role="status" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={spring.delight} className={cn("flex flex-col items-center gap-4 text-center", className)}>
        <span className="flex size-14 items-center justify-center rounded-2xl bg-success-soft text-success-text">
          <MailCheck className="size-6" aria-hidden="true" />
        </span>
        <AuthHeading title="Confirm your email" description={<>We sent an email to <strong className="font-medium text-foreground">{email}</strong>. Open the link to activate your account.</>} />
      </motion.div>
    );
  }

  return (
    <div data-slot="signup-form" className={cn("flex flex-col gap-6", className)}>
      <AuthHeading title="Create your account" description="14-day free trial, no credit card required." />
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-name`} className="text-body-sm font-medium">
            Full name
          </label>
          <Input id={`${id}-name`} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} aria-invalid={submitted && name.trim().length < 2 ? true : undefined} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-email`} className="text-body-sm font-medium">
            Work email
          </label>
          <Input id={`${id}-email`} type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@company.com" aria-invalid={submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? true : undefined} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-password`} className="text-body-sm font-medium">
            Password
          </label>
          <div className="relative">
            <Input id={`${id}-password`} type={visible ? "text" : "password"} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} aria-describedby={`${id}-rules`} aria-invalid={submitted && passed < rules.length ? true : undefined} className="pr-10" />
            <button type="button" onClick={() => setVisible((value) => !value)} aria-label={visible ? "Hide password" : "Show password"} className="absolute right-1 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
              {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          <div className="mt-1 grid grid-cols-4 gap-1" aria-hidden="true">
            {rules.map((rule, index) => (
              <span key={rule.id} className={cn("h-1 rounded-full transition-colors duration-300", index < passed ? (passed === rules.length ? "bg-fenix-green-9" : passed >= 2 ? "bg-fenix-amber-9" : "bg-fenix-red-9") : "bg-fenix-gray-5")} />
            ))}
          </div>
          <ul id={`${id}-rules`} className="mt-1 grid grid-cols-2 gap-1">
            {rules.map((rule) => {
              const ok = rule.test(password);
              return (
                <li key={rule.id} className={cn("flex items-center gap-1.5 text-caption transition-colors", ok ? "text-success-text" : "text-muted-foreground")}>
                  {ok ? <Check className="size-3" aria-hidden="true" /> : <X className="size-3" aria-hidden="true" />}
                  {rule.label}
                  <span className="sr-only">{ok ? "met" : "not met"}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <label className="flex items-start gap-2 text-body-sm">
          <Checkbox checked={terms} onCheckedChange={(checked) => setTerms(checked === true)} aria-invalid={submitted && !terms ? true : undefined} className="mt-0.5" />
          <span>
            I accept the{" "}
            <a href={termsHref} className="text-primary underline underline-offset-4">
              terms of service
            </a>{" "}
            and have read the{" "}
            <a href={privacyHref} className="text-primary underline underline-offset-4">
              privacy policy
            </a>
            .
          </span>
        </label>
        {submitted && !valid && (
          <p role="alert" className="text-footnote text-danger-text">
            Check the highlighted fields.
          </p>
        )}
        {state === "failed" && (
          <p role="alert" className="text-footnote text-danger-text">
            We couldn&apos;t create your account. Try again in a moment.
          </p>
        )}
        <Button type="submit" size="lg" loading={state === "loading"}>
          Create account
        </Button>
      </form>
      <p className="text-center text-body-sm text-muted-foreground">
        Already have an account?{" "}
        <a href={loginHref} className="font-medium text-primary underline-offset-4 hover:underline">
          Sign in
        </a>
      </p>
    </div>
  );
}

export { SignupForm };
