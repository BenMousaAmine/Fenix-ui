"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, RotateCw, UserPlus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { hueOf, initials, team as demoTeam, type Person } from "@/registry/fenix-ui/blocks/app-demo-data";
import { SettingsSection } from "@/registry/fenix-ui/blocks/settings-layout";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Meter } from "@/registry/fenix-ui/ui/meter";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { toast } from "@/registry/fenix-ui/ui/toast";

const roles = [
  { value: "Admin", label: "Admin" },
  { value: "Member", label: "Member" },
  { value: "Guest", label: "Guest" },
];

type Invite = { id: string; email: string; role: string; sent: string };

type SettingsTeamProps = {
  members?: ReadonlyArray<Person>;
  seats?: number;
  onInvite?: (invite: { email: string; role: string }) => Promise<void> | void;
  onResendInvite?: (email: string) => void;
  className?: string;
};

function RoleSelect({ value, onChange, label, disabled }: { value: string; onChange: (value: string) => void; label: string; disabled?: boolean }) {
  return (
    <Select items={roles} value={value} onValueChange={(next) => onChange(String(next))} disabled={disabled}>
      <SelectTrigger size="sm" aria-label={label} className="w-32">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {roles.map((role) => (
          <SelectItem key={role.value} value={role.value}>
            {role.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function SettingsTeam({ members: initialMembers = demoTeam, seats = 10, onInvite, onResendInvite, className }: SettingsTeamProps) {
  const id = useId();
  const [members, setMembers] = useState(() => [...initialMembers]);
  const [invites, setInvites] = useState<Array<Invite>>([{ id: "i1", email: "paul@lumen.example", role: "Member", sent: "2 days ago" }]);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Member");
  const [error, setError] = useState<string | null>(null);
  const [inviting, setInviting] = useState(false);
  const used = members.length + invites.length;

  const invite = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return setError("Check the email address.");
    if (members.some((member) => member.email === value) || invites.some((item) => item.email === value)) return setError("This person is already on the team or invited.");
    if (used >= seats) return setError("You're out of seats. Add more from Billing.");
    setError(null);
    setInviting(true);
    try {
      await onInvite?.({ email: value, role });
      setInvites((current) => [{ id: `i${Date.now()}`, email: value, role, sent: "just now" }, ...current]);
      setEmail("");
      toast.success(`Invite sent to ${value}`);
    } catch {
      setError("We couldn't send the invite. Try again.");
    } finally {
      setInviting(false);
    }
  };

  const cancelInvite = (target: Invite) => {
    const position = invites.findIndex((item) => item.id === target.id);
    setInvites((current) => current.filter((item) => item.id !== target.id));
    toast(`Invite to ${target.email} canceled`, { action: { label: "Undo", onClick: () => setInvites((current) => current.toSpliced(position, 0, target)) } });
  };

  const remove = (person: Person) => {
    const position = members.findIndex((member) => member.id === person.id);
    setMembers((current) => current.filter((member) => member.id !== person.id));
    toast(`${person.name} removed from the team`, { action: { label: "Undo", onClick: () => setMembers((current) => current.toSpliced(position, 0, person)) } });
  };

  return (
    <div data-slot="settings-team" className={cn("flex flex-col", className)}>
      <SettingsSection title="Invite people" description="They get an email with a link to join the workspace.">
        <form onSubmit={invite} noValidate className="flex flex-col gap-2">
          <div className="flex flex-col gap-2 sm:flex-row">
            <label htmlFor={`${id}-email`} className="sr-only">
              Email to invite
            </label>
            <Input id={`${id}-email`} type="email" placeholder="name@company.com" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} className="flex-1" />
            <Select items={roles} value={role} onValueChange={(next) => setRole(String(next))}>
              <SelectTrigger aria-label="Invitee role" className="sm:w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="submit" loading={inviting}>
              <UserPlus />
              Invite
            </Button>
          </div>
          {error && (
            <p id={`${id}-error`} role="alert" className="text-footnote text-danger-text">
              {error}
            </p>
          )}
        </form>
        <Meter label={`${used} of ${seats} seats used`} value={(used / seats) * 100} />
      </SettingsSection>
      {invites.length > 0 && (
        <SettingsSection title="Pending invites">
          <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
            <AnimatePresence initial={false}>
              {invites.map((item) => (
                <motion.li key={item.id} layout initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }} transition={spring.snappy} className="flex items-center gap-3 px-4 py-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-dashed border-border text-muted-foreground">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-body-sm font-medium">{item.email}</span>
                    <span className="text-caption text-muted-foreground">
                      {item.role} · sent {item.sent}
                    </span>
                  </span>
                  {onResendInvite && (
                    <Button variant="ghost" size="icon-sm" aria-label={`Resend to ${item.email}`} onClick={() => onResendInvite(item.email)}>
                      <RotateCw />
                    </Button>
                  )}
                  <Button variant="ghost" size="icon-sm" aria-label={`Cancel invite to ${item.email}`} onClick={() => cancelInvite(item)}>
                    <X />
                  </Button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </SettingsSection>
      )}
      <SettingsSection title="Members" description={`${members.length} ${members.length === 1 ? "person" : "people"} in the workspace.`}>
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          <AnimatePresence initial={false}>
            {members.map((member) => {
              const owner = member.role === "Owner";
              return (
                <motion.li key={member.id} layout exit={{ opacity: 0, height: 0 }} transition={spring.snappy} className="flex flex-wrap items-center gap-3 px-4 py-3">
                  <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full text-caption font-medium text-white" style={{ background: `oklch(0.6 0.15 ${hueOf(member.name)})` }}>
                    {initials(member.name)}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-body-sm font-medium">{member.name}</span>
                    <span className="truncate text-caption text-muted-foreground">{member.email}</span>
                  </span>
                  {owner ? (
                    <Badge variant="soft">Owner</Badge>
                  ) : (
                    <>
                      <RoleSelect value={member.role} label={`Role for ${member.name}`} onChange={(value) => setMembers((current) => current.map((item) => (item.id === member.id ? { ...item, role: value } : item)))} />
                      <Button variant="ghost" size="icon-sm" aria-label={`Remove ${member.name}`} onClick={() => remove(member)}>
                        <X />
                      </Button>
                    </>
                  )}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </SettingsSection>
    </div>
  );
}

export { SettingsTeam };
