"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Camera, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { hueOf, initials } from "@/registry/fenix-ui/blocks/app-demo-data";
import { SettingsSaveBar, SettingsSection } from "@/registry/fenix-ui/blocks/settings-layout";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Profile = { name: string; username: string; bio: string; language: string; timezone: string };

const languages = [
  { value: "it", label: "Italiano" },
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
];

const timezones = [
  { value: "Europe/Rome", label: "Rome (CET)" },
  { value: "Europe/Lisbon", label: "Lisbon (WET)" },
  { value: "Europe/London", label: "London (GMT)" },
  { value: "America/New_York", label: "New York (EST)" },
];

type SettingsProfileProps = {
  initial?: Profile;
  email?: string;
  onSave?: (profile: Profile) => Promise<void> | void;
  className?: string;
};

function SettingsProfile({ initial = { name: "Emma Carter", username: "emma", bio: "Operations manager. I take care of processes, numbers and coffee.", language: "en", timezone: "America/New_York" }, email = "emma@fenix.example", onSave, className }: SettingsProfileProps) {
  const id = useId();
  const fileInput = useRef<HTMLInputElement>(null);
  const [saved, setSaved] = useState(initial);
  const [profile, setProfile] = useState(initial);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(saved) !== JSON.stringify(profile);
  const usernameValid = /^[a-z0-9-]{3,20}$/.test(profile.username);

  useEffect(() => () => {
    if (avatar) URL.revokeObjectURL(avatar);
  }, [avatar]);

  const save = async () => {
    if (!usernameValid) return;
    setSaving(true);
    try {
      if (onSave) await onSave(profile);
      else await new Promise((resolve) => setTimeout(resolve, 600));
      setSaved(profile);
      toast.success("Profile updated");
    } catch {
      toast.error("Profile not saved", { description: "Your changes are still here. Try saving again." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div data-slot="settings-profile" className={cn("flex flex-col", className)}>
      <SettingsSection title="Photo" description="Shown in comments, mentions and chat.">
        <div className="flex items-center gap-4">
          <span className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full text-title text-white" style={{ background: `oklch(0.6 0.15 ${hueOf(profile.name)})` }}>
            {avatar ? <img src={avatar} alt="Photo preview" className="size-full object-cover" /> : initials(profile.name)}
          </span>
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileInput}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="sr-only"
              aria-label="Upload a photo"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                if (file.size > 2 * 1024 * 1024) {
                  toast.error("The photo must be smaller than 2 MB");
                  return;
                }
                setAvatar(URL.createObjectURL(file));
              }}
            />
            <Button variant="outline" size="sm" onClick={() => fileInput.current?.click()}>
              <Camera />
              Change photo
            </Button>
            {avatar && (
              <Button variant="ghost" size="sm" onClick={() => setAvatar(null)}>
                <Trash2 />
                Remove
              </Button>
            )}
            <p className="w-full text-caption text-muted-foreground">PNG, JPG or WebP, up to 2 MB.</p>
          </div>
        </div>
      </SettingsSection>
      <SettingsSection title="Personal information">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-name`} className="text-body-sm font-medium">
              Full name
            </label>
            <Input id={`${id}-name`} autoComplete="name" value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-username`} className="text-body-sm font-medium">
              Username
            </label>
            <div className="flex">
              <span className="flex items-center rounded-l-lg border border-r-0 border-border bg-muted px-3 text-body-sm text-muted-foreground">fenix.app/</span>
              <Input
                id={`${id}-username`}
                value={profile.username}
                onChange={(event) => setProfile({ ...profile, username: event.target.value.toLowerCase() })}
                aria-invalid={!usernameValid || undefined}
                aria-describedby={`${id}-username-help`}
                className="rounded-l-none"
              />
            </div>
            <p id={`${id}-username-help`} className={cn("text-caption", usernameValid ? "text-muted-foreground" : "text-danger-text")}>
              3 to 20 characters: lowercase letters, numbers and hyphens.
            </p>
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-body-sm font-medium">Email</span>
            <div className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-body-sm">
              {email}
              <span className="text-caption text-muted-foreground">Change it in Account</span>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <div className="flex items-baseline justify-between">
              <label htmlFor={`${id}-bio`} className="text-body-sm font-medium">
                Bio
              </label>
              <span className={cn("text-caption tabular-nums", profile.bio.length > 160 ? "text-danger-text" : "text-muted-foreground")}>{profile.bio.length}/160</span>
            </div>
            <Textarea id={`${id}-bio`} value={profile.bio} onChange={(event) => setProfile({ ...profile, bio: event.target.value })} maxLength={200} className="min-h-24" />
          </div>
        </div>
      </SettingsSection>
      <SettingsSection title="Preferences" description="Interface language and time zone for dates and notifications.">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { key: "language" as const, label: "Language", items: languages },
            { key: "timezone" as const, label: "Time zone", items: timezones },
          ].map((entry) => (
            <div key={entry.key} className="flex flex-col gap-1.5">
              <span id={`${id}-${entry.key}`} className="text-body-sm font-medium">
                {entry.label}
              </span>
              <Select items={entry.items} value={profile[entry.key]} onValueChange={(value) => setProfile({ ...profile, [entry.key]: String(value) })}>
                <SelectTrigger aria-labelledby={`${id}-${entry.key}`} className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {entry.items.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
      </SettingsSection>
      <SettingsSaveBar dirty={dirty || avatar !== null} saving={saving} onReset={() => { setProfile(saved); setAvatar(null); }} onSave={save} />
    </div>
  );
}

export { SettingsProfile };
