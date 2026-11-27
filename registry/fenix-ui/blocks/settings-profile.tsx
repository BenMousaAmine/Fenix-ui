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
  { value: "Europe/Rome", label: "Roma (CET)" },
  { value: "Europe/Lisbon", label: "Lisbona (WET)" },
  { value: "Europe/London", label: "Londra (GMT)" },
  { value: "America/New_York", label: "New York (EST)" },
];

type SettingsProfileProps = {
  initial?: Profile;
  email?: string;
  className?: string;
};

function SettingsProfile({ initial = { name: "Giulia Rinaldi", username: "giulia", bio: "Operations manager. Mi occupo di processi, numeri e caffè.", language: "it", timezone: "Europe/Rome" }, email = "giulia@fenix.example", className }: SettingsProfileProps) {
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
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSaved(profile);
    setSaving(false);
    toast.success("Profilo aggiornato");
  };

  return (
    <div data-slot="settings-profile" className={cn("flex flex-col", className)}>
      <SettingsSection title="Foto" description="Si vede nei commenti, nelle menzioni e nella chat.">
        <div className="flex items-center gap-4">
          <span className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full text-title text-white" style={{ background: `oklch(0.6 0.15 ${hueOf(profile.name)})` }}>
            {avatar ? <img src={avatar} alt="Anteprima della foto" className="size-full object-cover" /> : initials(profile.name)}
          </span>
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileInput}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="sr-only"
              aria-label="Carica una foto"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                if (file.size > 2 * 1024 * 1024) {
                  toast.error("La foto deve pesare meno di 2 MB");
                  return;
                }
                setAvatar(URL.createObjectURL(file));
              }}
            />
            <Button variant="outline" size="sm" onClick={() => fileInput.current?.click()}>
              <Camera />
              Cambia foto
            </Button>
            {avatar && (
              <Button variant="ghost" size="sm" onClick={() => setAvatar(null)}>
                <Trash2 />
                Rimuovi
              </Button>
            )}
            <p className="w-full text-caption text-muted-foreground">PNG, JPG o WebP, massimo 2 MB.</p>
          </div>
        </div>
      </SettingsSection>
      <SettingsSection title="Informazioni personali">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-name`} className="text-body-sm font-medium">
              Nome e cognome
            </label>
            <Input id={`${id}-name`} autoComplete="name" value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-username`} className="text-body-sm font-medium">
              Nome utente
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
              Da 3 a 20 caratteri: lettere minuscole, numeri e trattini.
            </p>
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-body-sm font-medium">Email</span>
            <div className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-body-sm">
              {email}
              <span className="text-caption text-muted-foreground">Si cambia in Account</span>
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
      <SettingsSection title="Preferenze" description="Lingua dell'interfaccia e fuso orario per date e notifiche.">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { key: "language" as const, label: "Lingua", items: languages },
            { key: "timezone" as const, label: "Fuso orario", items: timezones },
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
