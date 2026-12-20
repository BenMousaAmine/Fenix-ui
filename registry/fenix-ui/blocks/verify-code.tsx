"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { AuthHeading } from "@/registry/fenix-ui/blocks/auth-layout";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { OtpInput } from "@/registry/fenix-ui/ui/otp-input";
import { Spinner } from "@/registry/fenix-ui/ui/spinner";

type VerifyCodeProps = {
  email?: string;
  length?: number;
  onVerify?: (code: string) => Promise<boolean> | boolean;
  onResend?: () => Promise<void> | void;
  cooldown?: number;
  demoCode?: string;
  className?: string;
};

function VerifyCode({ email = "emma@fenix.example", length = 6, onVerify, onResend, cooldown = 30, demoCode = "246810", className }: VerifyCodeProps) {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "checking" | "error" | "done">("idle");
  const [wait, setWait] = useState(cooldown);
  const [attempt, setAttempt] = useState(0);
  const [failure, setFailure] = useState<"verify" | "resend" | null>(null);

  useEffect(() => {
    if (wait <= 0) return;
    const timer = window.setTimeout(() => setWait((current) => current - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [wait]);

  const verify = async (code: string) => {
    setFailure(null);
    setState("checking");
    try {
      const ok = onVerify ? await onVerify(code) : await new Promise<boolean>((resolve) => setTimeout(() => resolve(code === demoCode), 600));
      if (ok) setState("done");
      else {
        setState("error");
        setAttempt((current) => current + 1);
        setValue("");
      }
    } catch {
      setState("idle");
      setFailure("verify");
    }
  };

  const resend = async () => {
    setFailure(null);
    setState("idle");
    try {
      if (onResend) await onResend();
      setWait(cooldown);
    } catch {
      setFailure("resend");
    }
  };

  return (
    <div data-slot="verify-code" className={cn("flex flex-col gap-6", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {state === "done" ? (
          <motion.div key="done" role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={spring.delight} className="flex flex-col items-center gap-4 text-center">
            <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ ...spring.delight, delay: 0.1 }} className="flex size-14 items-center justify-center rounded-2xl bg-success-soft text-success-text">
              <CheckCircle2 className="size-7" aria-hidden="true" />
            </motion.span>
            <AuthHeading title="Verification complete" description="Taking you to your workspace…" />
          </motion.div>
        ) : (
          <motion.div key="form" exit={{ opacity: 0 }} className="flex flex-col gap-6">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-fenix-blue-3 text-fenix-blue-11">
              <ShieldCheck className="size-6" aria-hidden="true" />
            </span>
            <AuthHeading title="Enter the code" description={<>We sent a {length}-digit code to <strong className="font-medium text-foreground">{email}</strong>.</>} />
            <motion.div key={attempt} animate={state === "error" ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }} transition={{ duration: 0.4 }} className="flex flex-col gap-3">
              <OtpInput length={length} value={value} onValueChange={(next) => { setValue(next); setFailure(null); if (state === "error") setState("idle"); }} onValueComplete={(code) => void verify(code)} disabled={state === "checking"} aria-label={`${length}-digit code`} aria-invalid={state === "error" || undefined} />
              {failure && (
                <p role="alert" className="flex flex-wrap items-center gap-x-2 text-footnote text-danger-text">
                  {failure === "verify" ? "We couldn't check the code." : "We couldn't send a new code. Try again in a moment."}
                  {failure === "verify" && (
                    <Button variant="link" size="sm" onClick={() => void verify(value)} className="h-auto p-0">
                      Try again
                    </Button>
                  )}
                </p>
              )}
              <p hidden={failure !== null} role={state === "error" ? "alert" : undefined} className={cn("flex min-h-5 items-center gap-2 text-footnote", state === "error" ? "text-danger-text" : "text-muted-foreground")}>
                {state === "checking" && <Spinner className="size-3.5" />}
                {state === "checking" ? "Verifying…" : state === "error" ? "Invalid code, try again." : demoCode ? `In this demo the code is ${demoCode}.` : "The code expires in 10 minutes."}
              </p>
            </motion.div>
            <p className="text-body-sm text-muted-foreground">
              Didn't get it?{" "}
              <Button variant="link" size="sm" disabled={wait > 0} onClick={() => void resend()} className="h-auto p-0 align-baseline">
                {wait > 0 ? `Resend in ${wait} s` : "Send a new code"}
              </Button>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { VerifyCode };
