"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, KeyRound, MailCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { AuthHeading } from "@/registry/fenix-ui/blocks/auth-layout";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";

type ForgotPasswordProps = {
  onRequest?: (email: string) => Promise<void> | void;
  loginHref?: string;
  cooldown?: number;
  className?: string;
};

function ForgotPassword({ onRequest, loginHref = "#", cooldown = 30, className }: ForgotPasswordProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (wait <= 0) return;
    const timer = window.setTimeout(() => setWait((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [wait]);

  const send = async () => {
    setState("loading");
    try {
      if (onRequest) await onRequest(email);
      else await new Promise((resolve) => setTimeout(resolve, 700));
      setState("sent");
      setWait(cooldown);
    } catch {
      setState("idle");
      setError("We couldn't send the email. Try again in a moment.");
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Enter a valid email address.");
    setError(null);
    void send();
  };

  return (
    <div data-slot="forgot-password" className={cn("flex flex-col gap-6", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {state === "sent" ? (
          <motion.div key="sent" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={spring.smooth} className="flex flex-col gap-6">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-fenix-blue-3 text-fenix-blue-11">
              <MailCheck className="size-6" aria-hidden="true" />
            </span>
            <AuthHeading title="Email sent" description={<>If <strong className="font-medium text-foreground">{email}</strong> has an account, you&apos;ll get a link to choose a new password. Check your spam folder too.</>} />
            <Button variant="outline" disabled={wait > 0} onClick={() => void send()}>
              {wait > 0 ? `Resend in ${wait}s` : "Resend"}
            </Button>
          </motion.div>
        ) : (
          <motion.div key="form" exit={{ opacity: 0 }} className="flex flex-col gap-6">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-muted text-foreground">
              <KeyRound className="size-6" aria-hidden="true" />
            </span>
            <AuthHeading title="Forgot password?" description="Enter the email you signed up with and we'll send you a link to reset it." />
            <form onSubmit={submit} noValidate className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor={`${id}-email`} className="text-body-sm font-medium">
                  Email
                </label>
                <Input id={`${id}-email`} type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@company.com" aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
                {error && (
                  <p id={`${id}-error`} className="text-footnote text-danger-text">
                    {error}
                  </p>
                )}
              </div>
              <Button type="submit" size="lg" loading={state === "loading"}>
                Send me the link
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <a href={loginHref} className="inline-flex items-center gap-1.5 self-center text-body-sm text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to sign in
      </a>
    </div>
  );
}

export { ForgotPassword };
