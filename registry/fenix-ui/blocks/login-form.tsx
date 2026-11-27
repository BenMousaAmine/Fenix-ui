"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Building2, CheckCircle2, Eye, EyeOff, Fingerprint, MailCheck, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { AuthDivider, AuthHeading } from "@/registry/fenix-ui/blocks/auth-layout";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Input } from "@/registry/fenix-ui/ui/input";

type LoginFormProps = {
  onLogin?: (credentials: { email: string; password: string; remember: boolean }) => Promise<void> | void;
  onMagicLink?: (email: string) => Promise<void> | void;
  forgotHref?: string;
  signupHref?: string;
  className?: string;
};

function LoginForm({ onLogin, onMagicLink, forgotHref = "#", signupHref = "#", className }: LoginFormProps) {
  const id = useId();
  const [mode, setMode] = useState<"password" | "magic">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "sent" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!emailValid) return setError("Scrivi un indirizzo email valido.");
    if (mode === "password" && password.length === 0) return setError("Scrivi la password.");
    setError(null);
    setState("loading");
    try {
      if (mode === "magic") {
        if (onMagicLink) await onMagicLink(email);
        else await new Promise((resolve) => setTimeout(resolve, 700));
        setState("sent");
      } else {
        if (onLogin) await onLogin({ email, password, remember });
        else {
          await new Promise((resolve) => setTimeout(resolve, 700));
          if (password.length < 8) throw new Error("demo");
        }
        setState("done");
      }
    } catch {
      setState("idle");
      setError("Email o password non corretti. Riprova o usa il link via email.");
    }
  };

  if (state === "done") {
    return (
      <motion.div data-slot="login-form" role="status" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={spring.delight} className={cn("flex flex-col items-center gap-4 text-center", className)}>
        <span className="flex size-14 items-center justify-center rounded-2xl bg-success-soft text-success-text">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <AuthHeading title="Accesso eseguito" description="Ti stiamo portando al tuo workspace…" />
      </motion.div>
    );
  }

  if (state === "sent") {
    return (
      <motion.div data-slot="login-form" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={spring.smooth} className={cn("flex flex-col items-center gap-4 text-center", className)}>
        <span className="flex size-14 items-center justify-center rounded-2xl bg-fenix-blue-3 text-fenix-blue-11">
          <MailCheck className="size-6" aria-hidden="true" />
        </span>
        <AuthHeading title="Controlla la posta" description={<>Abbiamo mandato un link di accesso a <strong className="font-medium text-foreground">{email}</strong>. Vale per 15 minuti.</>} />
        <Button variant="ghost" size="sm" onClick={() => setState("idle")}>
          Usa un altro indirizzo
        </Button>
      </motion.div>
    );
  }

  return (
    <div data-slot="login-form" className={cn("flex flex-col gap-6", className)}>
      <AuthHeading title="Bentornato" description="Accedi al tuo workspace." />
      <div className="grid gap-2">
        <Button variant="outline" type="button">
          <Fingerprint />
          Accedi con passkey
        </Button>
        <Button variant="outline" type="button">
          <Building2 />
          Accedi con SSO aziendale
        </Button>
      </div>
      <AuthDivider />
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-email`} className="text-body-sm font-medium">
            Email di lavoro
          </label>
          <Input id={`${id}-email`} type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nome@azienda.it" aria-invalid={error && !emailValid ? true : undefined} />
        </div>
        <AnimatePresence initial={false}>
          {mode === "password" && (
            <motion.div key="password" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring.smooth} className="overflow-hidden">
              <div className="flex flex-col gap-1.5 p-px">
                <div className="flex items-baseline justify-between">
                  <label htmlFor={`${id}-password`} className="text-body-sm font-medium">
                    Password
                  </label>
                  <a href={forgotHref} className="text-footnote text-primary underline-offset-4 hover:underline">
                    Password dimenticata?
                  </a>
                </div>
                <div className="relative">
                  <Input id={`${id}-password`} type={visible ? "text" : "password"} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="pr-10" />
                  <button type="button" onClick={() => setVisible((value) => !value)} aria-label={visible ? "Nascondi la password" : "Mostra la password"} className="absolute right-1 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
                    {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                <label className="mt-1 flex items-center gap-2 text-body-sm">
                  <Checkbox checked={remember} onCheckedChange={(checked) => setRemember(checked === true)} />
                  Ricordami su questo dispositivo
                </label>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {error && (
          <motion.p role="alert" initial={{ x: -6 }} animate={{ x: [0, -6, 6, -3, 3, 0] }} transition={{ duration: 0.4 }} className="text-footnote text-danger-text">
            {error}
          </motion.p>
        )}
        <Button type="submit" size="lg" loading={state === "loading"}>
          {mode === "password" ? "Accedi" : "Mandami il link"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => { setMode(mode === "password" ? "magic" : "password"); setError(null); }}>
          <Wand2 />
          {mode === "password" ? "Accedi con un link via email" : "Accedi con la password"}
        </Button>
      </form>
      <p className="text-center text-body-sm text-muted-foreground">
        Non hai un account?{" "}
        <a href={signupHref} className="font-medium text-primary underline-offset-4 hover:underline">
          Registrati gratis
        </a>
      </p>
    </div>
  );
}

export { LoginForm };
