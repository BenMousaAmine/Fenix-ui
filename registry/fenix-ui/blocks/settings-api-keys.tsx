"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, Check, Copy, KeyRound, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { SettingsSection } from "@/registry/fenix-ui/blocks/settings-layout";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/registry/fenix-ui/ui/alert-dialog";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/registry/fenix-ui/ui/dialog";
import { Input } from "@/registry/fenix-ui/ui/input";
import { RadioGroup, RadioGroupItem } from "@/registry/fenix-ui/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Scope = "read" | "write";

type ApiKey = { id: string; name: string; prefix: string; scope: Scope; created: string; lastUsed: string; expires: string };

const expiries = [
  { value: "30", label: "In 30 days" },
  { value: "90", label: "In 90 days" },
  { value: "365", label: "In 1 year" },
  { value: "0", label: "Never" },
];

function generateKey(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return `fx_test_${Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("")}`;
}

function SettingsApiKeys({ className }: { className?: string }) {
  const id = useId();
  const [keys, setKeys] = useState<Array<ApiKey>>([
    { id: "k1", name: "Online store", prefix: "fx_test_8f2a", scope: "write", created: "Mar 12, 2026", lastUsed: "2 min ago", expires: "Never" },
    { id: "k2", name: "Excel reports", prefix: "fx_test_c41d", scope: "read", created: "Sep 4, 2026", lastUsed: "yesterday", expires: "Dec 4, 2026" },
  ]);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [scope, setScope] = useState<Scope>("read");
  const [expiry, setExpiry] = useState("90");
  const [created, setCreated] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [revoke, setRevoke] = useState<ApiKey | null>(null);

  const reset = () => {
    setName("");
    setScope("read");
    setExpiry("90");
    setCreated(null);
    setCopied(false);
  };

  const create = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) return;
    const secret = generateKey();
    const days = Number(expiry);
    const expires = days === 0 ? "Never" : new Date(Date.now() + days * 86_400_000).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
    setKeys((current) => [{ id: `k${Date.now()}`, name: name.trim(), prefix: secret.slice(0, 12), scope, created: "today", lastUsed: "never", expires }, ...current]);
    setCreated(secret);
  };

  const copy = async () => {
    if (!created) return;
    try {
      await navigator.clipboard.writeText(created);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div data-slot="settings-api-keys" className={cn("flex flex-col", className)}>
      <SettingsSection title="API keys" description="Use them to connect your systems to Fenix. Treat them like passwords.">
        <div className="flex justify-end">
          <Button
            onClick={() => {
              reset();
              setOpen(true);
            }}
          >
            <Plus />
            Create key
          </Button>
        </div>
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          <AnimatePresence initial={false}>
            {keys.map((key) => (
              <motion.li key={key.id} layout initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }} transition={spring.snappy} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <KeyRound className="size-4 text-muted-foreground" aria-hidden="true" />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="flex flex-wrap items-center gap-2 text-body-sm font-medium">
                    {key.name}
                    <Badge variant={key.scope === "write" ? "warning" : "secondary"} size="sm">
                      {key.scope === "write" ? "Read and write" : "Read only"}
                    </Badge>
                  </span>
                  <span className="font-mono text-caption text-muted-foreground">{key.prefix}••••••••</span>
                  <span className="text-caption text-muted-foreground">
                    Created {key.created} · last used {key.lastUsed} · expires {key.expires === "Never" ? "never" : key.expires}
                  </span>
                </span>
                <Button variant="ghost" size="sm" className="hover:text-danger-text" onClick={() => setRevoke(key)}>
                  Revoke
                </Button>
              </motion.li>
            ))}
          </AnimatePresence>
          {keys.length === 0 && <li className="px-4 py-10 text-center text-body-sm text-muted-foreground">No keys yet. Create one to get started.</li>}
        </ul>
      </SettingsSection>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          {created ? (
            <>
              <DialogHeader>
                <DialogTitle>Key created</DialogTitle>
                <DialogDescription>Copy it now. For security, we won&apos;t show it again.</DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-border bg-muted p-3">
                  <code className="min-w-0 flex-1 break-all font-mono text-footnote">{created}</code>
                  <Button variant="outline" size="icon-sm" onClick={copy} aria-label={copied ? "Copied" : "Copy key"}>
                    {copied ? <Check /> : <Copy />}
                  </Button>
                </div>
                <p className="flex items-start gap-2 rounded-xl bg-warning-soft p-3 text-footnote text-warning-text">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  Don&apos;t share it or store it in your code. If you lose it, revoke it and create a new one.
                </p>
              </div>
              <DialogFooter>
                <Button onClick={() => setOpen(false)}>I&apos;ve saved the key</Button>
              </DialogFooter>
            </>
          ) : (
            <form onSubmit={create} className="flex flex-col gap-5">
              <DialogHeader>
                <DialogTitle>New API key</DialogTitle>
                <DialogDescription>Give it a name that reminds you where it&apos;s used.</DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-1.5">
                <label htmlFor={`${id}-name`} className="text-body-sm font-medium">
                  Name
                </label>
                <Input id={`${id}-name`} value={name} onChange={(event) => setName(event.target.value)} placeholder="Warehouse integration" autoComplete="off" />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-body-sm font-medium">Permissions</span>
                <RadioGroup value={scope} onValueChange={(value) => setScope(value as Scope)} aria-label="Permissions">
                  <label className="flex items-start gap-3">
                    <RadioGroupItem value="read" className="mt-0.5" />
                    <span className="flex flex-col">
                      <span className="text-body-sm">Read only</span>
                      <span className="text-caption text-muted-foreground">Can read customers, orders and reports</span>
                    </span>
                  </label>
                  <label className="flex items-start gap-3">
                    <RadioGroupItem value="write" className="mt-0.5" />
                    <span className="flex flex-col">
                      <span className="text-body-sm">Read and write</span>
                      <span className="text-caption text-muted-foreground">Can also create and edit data</span>
                    </span>
                  </label>
                </RadioGroup>
              </div>
              <div className="flex flex-col gap-1.5">
                <span id={`${id}-expiry`} className="text-body-sm font-medium">
                  Expiration
                </span>
                <Select items={expiries} value={expiry} onValueChange={(value) => setExpiry(String(value))}>
                  <SelectTrigger aria-labelledby={`${id}-expiry`} className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {expiries.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={name.trim().length < 2}>
                  Create key
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
      <AlertDialog open={revoke !== null} onOpenChange={(next) => !next && setRevoke(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Revoke &ldquo;{revoke?.name}&rdquo;?</AlertDialogTitle>
            <AlertDialogDescription>Requests using this key stop working immediately.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="outline" />}>Cancel</AlertDialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                if (revoke) {
                  setKeys((current) => current.filter((key) => key.id !== revoke.id));
                  toast(`Key "${revoke.name}" revoked`);
                }
                setRevoke(null);
              }}
            >
              Revoke
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export { SettingsApiKeys };
