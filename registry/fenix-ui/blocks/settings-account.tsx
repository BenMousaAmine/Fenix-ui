"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Laptop, Monitor, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";
import { ActionPanel, ActionPanelGroup } from "@/registry/fenix-ui/blocks/action-panel";
import { SettingsSection } from "@/registry/fenix-ui/blocks/settings-layout";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/registry/fenix-ui/ui/alert-dialog";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/registry/fenix-ui/ui/dialog";
import { Input } from "@/registry/fenix-ui/ui/input";
import { OtpInput } from "@/registry/fenix-ui/ui/otp-input";
import { Switch } from "@/registry/fenix-ui/ui/switch";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Session = { id: string; device: string; place: string; time: string; kind: "laptop" | "phone" | "desktop"; current?: boolean };

const initialSessions: ReadonlyArray<Session> = [
  { id: "s1", device: "MacBook Pro · Chrome", place: "New York, United States", time: "Active now", kind: "laptop", current: true },
  { id: "s2", device: "iPhone 16 · Safari", place: "New York, United States", time: "2 hours ago", kind: "phone" },
  { id: "s3", device: "Windows · Edge", place: "Lisbon, Portugal", time: "3 days ago", kind: "desktop" },
];

const sessionIcon = { laptop: Laptop, phone: Smartphone, desktop: Monitor };

function strength(password: string): number {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;
  return score;
}

const strengthLabel = ["Too weak", "Weak", "Fair", "Good", "Strong"];
const strengthColor = ["bg-fenix-red-9", "bg-fenix-red-9", "bg-fenix-amber-9", "bg-fenix-green-9", "bg-fenix-green-9"];

function PasswordStrength({ password }: { password: string }) {
  const score = strength(password);
  return (
    <div className="flex flex-col gap-1.5" aria-live="polite">
      <div className="grid grid-cols-4 gap-1">
        {[0, 1, 2, 3].map((index) => (
          <span key={index} className={cn("h-1 rounded-full transition-colors duration-300", password && index < score ? strengthColor[score] : "bg-fenix-gray-5")} />
        ))}
      </div>
      {password && <span className="text-caption text-muted-foreground">Strength: {strengthLabel[score]}</span>}
    </div>
  );
}

type SettingsAccountProps = {
  email?: string;
  onChangeEmail?: () => void;
  onDeleteAccount?: () => void;
  className?: string;
};

function SettingsAccount({ email = "emma@fenix.example", onChangeEmail, onDeleteAccount, className }: SettingsAccountProps) {
  const id = useId();
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [twoFactor, setTwoFactor] = useState(false);
  const [setupOpen, setSetupOpen] = useState(false);
  const [codes, setCodes] = useState<ReadonlyArray<string> | null>(null);
  const [sessions, setSessions] = useState(() => [...initialSessions]);
  const [confirmText, setConfirmText] = useState("");
  const [copied, setCopied] = useState(false);
  const passwordValid = passwords.current.length > 0 && strength(passwords.next) >= 3 && passwords.next === passwords.confirm;

  const changePassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!passwordValid) return;
    setPasswords({ current: "", next: "", confirm: "" });
    toast.success("Password updated", { description: "Your other sessions stay signed in." });
  };

  const verify = () => {
    const generated = Array.from({ length: 8 }, (_, index) => `${(4821 + index * 1379).toString(36)}-${(9173 + index * 7411).toString(36)}`.toUpperCase());
    setCodes(generated);
    setTwoFactor(true);
  };

  return (
    <div data-slot="settings-account" className={cn("flex flex-col", className)}>
      <SettingsSection title="Email" description="Used to sign in and receive important notifications.">
        <ActionPanel
          title={
            <span className="flex items-center gap-2">
              {email}
              <Badge variant="success" size="sm">
                Verified
              </Badge>
            </span>
          }
          description="We'll send a confirmation link to the new address."
          action={
            onChangeEmail && (
              <Button variant="outline" size="sm" onClick={onChangeEmail}>
                Change email
              </Button>
            )
          }
        />
      </SettingsSection>
      <SettingsSection title="Password" description="At least 12 characters, with uppercase letters, numbers and symbols.">
        <form onSubmit={changePassword} className="grid max-w-md gap-4">
          {[
            { key: "current" as const, label: "Current password", auto: "current-password" },
            { key: "next" as const, label: "New password", auto: "new-password" },
            { key: "confirm" as const, label: "Confirm new password", auto: "new-password" },
          ].map((entry) => (
            <div key={entry.key} className="flex flex-col gap-1.5">
              <label htmlFor={`${id}-${entry.key}`} className="text-body-sm font-medium">
                {entry.label}
              </label>
              <Input id={`${id}-${entry.key}`} type="password" autoComplete={entry.auto} value={passwords[entry.key]} onChange={(event) => setPasswords({ ...passwords, [entry.key]: event.target.value })} aria-invalid={entry.key === "confirm" && passwords.confirm.length > 0 && passwords.confirm !== passwords.next ? true : undefined} />
              {entry.key === "next" && <PasswordStrength password={passwords.next} />}
              {entry.key === "confirm" && passwords.confirm.length > 0 && passwords.confirm !== passwords.next && <span className="text-caption text-danger-text">Passwords don't match.</span>}
            </div>
          ))}
          <Button type="submit" disabled={!passwordValid} className="w-fit">
            Update password
          </Button>
        </form>
      </SettingsSection>
      <SettingsSection title="Two-factor authentication" description="On top of your password, we ask for a code from your authenticator app.">
        <ActionPanel
          title={twoFactor ? "On" : "Off"}
          description={twoFactor ? "We ask for a code on every new device." : "Recommended for all admin accounts."}
          action={
            <Switch
              checked={twoFactor}
              aria-label="Two-factor authentication"
              onCheckedChange={(checked) => {
                if (checked) {
                  setCodes(null);
                  setSetupOpen(true);
                } else {
                  setTwoFactor(false);
                  toast("Two-factor authentication turned off");
                }
              }}
            />
          }
        />
      </SettingsSection>
      <SettingsSection title="Active sessions" description="Devices that have signed in to your account.">
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          <AnimatePresence initial={false}>
            {sessions.map((session) => {
              const Icon = sessionIcon[session.kind];
              return (
                <motion.li key={session.id} layout exit={{ opacity: 0, height: 0 }} transition={spring.snappy} className="flex items-center gap-4 px-4 py-3">
                  <Icon className="size-5 text-muted-foreground" aria-hidden="true" />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="flex items-center gap-2 text-body-sm font-medium">
                      {session.device}
                      {session.current && (
                        <Badge variant="soft" size="sm">
                          This device
                        </Badge>
                      )}
                    </span>
                    <span className="text-caption text-muted-foreground">
                      {session.place} · {session.time}
                    </span>
                  </span>
                  {!session.current && (
                    <Button variant="ghost" size="sm" onClick={() => setSessions((current) => current.filter((item) => item.id !== session.id))}>
                      Sign out
                    </Button>
                  )}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
        {sessions.length > 1 && (
          <Button variant="outline" size="sm" className="w-fit" onClick={() => setSessions((current) => current.filter((item) => item.current))}>
            Sign out of all other sessions
          </Button>
        )}
      </SettingsSection>
      {onDeleteAccount && (
        <SettingsSection title="Danger zone">
          <ActionPanelGroup>
            <ActionPanel
              tone="danger"
              title="Delete account"
              description="We delete your profile and personal data. Workspace documents stay with the team."
              action={
                <AlertDialog onOpenChange={() => setConfirmText("")}>
                  <AlertDialogTrigger render={<Button variant="destructive" size="sm" />}>Delete account</AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Permanently delete your account?</AlertDialogTitle>
                      <AlertDialogDescription>This can&apos;t be undone. Type DELETE to confirm.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <label htmlFor={`${id}-confirm-delete`} className="sr-only">
                      Type DELETE to confirm
                    </label>
                    <Input id={`${id}-confirm-delete`} value={confirmText} onChange={(event) => setConfirmText(event.target.value)} placeholder="DELETE" autoComplete="off" />
                    <AlertDialogFooter>
                      <AlertDialogClose render={<Button variant="outline" />}>Cancel</AlertDialogClose>
                      <AlertDialogClose render={<Button variant="destructive" disabled={confirmText !== "DELETE"} onClick={onDeleteAccount} />}>Delete forever</AlertDialogClose>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              }
            />
          </ActionPanelGroup>
        </SettingsSection>
      )}
      <Dialog open={setupOpen} onOpenChange={setSetupOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{codes ? "Save your recovery codes" : "Turn on two-factor authentication"}</DialogTitle>
            <DialogDescription>{codes ? "Use them if you lose your phone. Each one works only once." : "Scan the code with your authenticator app and enter the 6 digits you see."}</DialogDescription>
          </DialogHeader>
          {codes ? (
            <div className="flex flex-col gap-3">
              <ul className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-4 font-mono text-body-sm">
                {codes.map((code) => (
                  <li key={code}>{code}</li>
                ))}
              </ul>
              <Button
                variant="outline"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(codes.join("\n"));
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1500);
                  } catch {
                    setCopied(false);
                  }
                }}
              >
                {copied ? <Check /> : <Copy />}
                {copied ? "Copied" : "Copy codes"}
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <svg viewBox="0 0 21 21" role="img" aria-label="Sample QR code" className="size-40 rounded-lg bg-white p-2 text-black" shapeRendering="crispEdges">
                {Array.from({ length: 441 }, (_, index) => {
                  const x = index % 21;
                  const y = Math.floor(index / 21);
                  const corner = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
                  const fx = x > 13 ? x - 14 : x;
                  const fy = y > 13 ? y - 14 : y;
                  const on = corner ? fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4) : (x * 5 + y * 11 + x * y) % 3 === 0;
                  return on ? <rect key={index} x={x} y={y} width={1} height={1} fill="currentColor" /> : null;
                })}
              </svg>
              <p className="font-mono text-caption text-muted-foreground">Setup key: JBSW Y3DP EHPK 3PXP</p>
              <OtpInput aria-label="6-digit code" onValueComplete={verify} />
            </div>
          )}
          <DialogFooter>
            <Button variant={codes ? "primary" : "outline"} onClick={() => setSetupOpen(false)}>
              {codes ? "Done" : "Cancel"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export { SettingsAccount };
