"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { SettingsSaveBar, SettingsSection } from "@/registry/fenix-ui/blocks/settings-layout";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/registry/fenix-ui/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Switch } from "@/registry/fenix-ui/ui/switch";
import { toast } from "@/registry/fenix-ui/ui/toast";

const channels = [
  { id: "email", label: "Email" },
  { id: "push", label: "Phone" },
  { id: "app", label: "In app" },
] as const;

type Channel = (typeof channels)[number]["id"];

type EventRow = { id: string; label: string; description: string; locked?: ReadonlyArray<Channel> };

const events: ReadonlyArray<{ group: string; rows: ReadonlyArray<EventRow> }> = [
  {
    group: "Collaboration",
    rows: [
      { id: "mention", label: "Mentions", description: "When someone @mentions you" },
      { id: "comment", label: "Comments", description: "On records you follow" },
      { id: "assign", label: "Assignments", description: "When you're assigned a customer or a task" },
    ],
  },
  {
    group: "Payments",
    rows: [
      { id: "paid", label: "Payment received", description: "Every successful payment" },
      { id: "failed", label: "Payment failed", description: "Always by email, for security", locked: ["email"] },
    ],
  },
  {
    group: "Reports",
    rows: [
      { id: "weekly", label: "Weekly summary", description: "Every Monday at 8 AM" },
      { id: "product", label: "Product updates", description: "Once a month" },
    ],
  },
];

type Matrix = Record<string, Record<Channel, boolean>>;

const initialMatrix: Matrix = {
  mention: { email: true, push: true, app: true },
  comment: { email: false, push: true, app: true },
  assign: { email: true, push: false, app: true },
  paid: { email: false, push: false, app: true },
  failed: { email: true, push: true, app: true },
  weekly: { email: true, push: false, app: false },
  product: { email: false, push: false, app: true },
};

type Settings = { matrix: Matrix; digest: string; quiet: boolean; from: string; to: string };

const hours = Array.from({ length: 24 }, (_, hour) => ({ value: `${String(hour).padStart(2, "0")}:00`, label: `${hour % 12 || 12}:00 ${hour < 12 ? "AM" : "PM"}` }));

function SettingsNotifications({ onSave, className }: { onSave?: (settings: Settings) => Promise<void> | void; className?: string }) {
  const initial: Settings = { matrix: initialMatrix, digest: "instant", quiet: true, from: "20:00", to: "08:00" };
  const [saved, setSaved] = useState(initial);
  const [settings, setSettings] = useState(initial);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(saved) !== JSON.stringify(settings);

  const toggle = (event: string, channel: Channel, value: boolean) =>
    setSettings((current) => ({ ...current, matrix: { ...current.matrix, [event]: { ...(current.matrix[event] ?? { email: false, push: false, app: false }), [channel]: value } } }));

  const save = async () => {
    setSaving(true);
    try {
      if (onSave) await onSave(settings);
      else await new Promise((resolve) => setTimeout(resolve, 500));
      setSaved(settings);
      toast.success("Preferences saved");
    } catch {
      toast.error("Preferences not saved", { description: "Your changes are still here. Try saving again." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div data-slot="settings-notifications" className={cn("flex flex-col", className)}>
      <SettingsSection title="What we notify you about, and where" description="Choose your preferred channels for each event.">
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[32rem] text-left">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="px-4 py-3 text-footnote font-medium text-muted-foreground">
                  Event
                </th>
                {channels.map((channel) => (
                  <th key={channel.id} scope="col" className="w-24 px-2 py-3 text-center text-footnote font-medium text-muted-foreground">
                    {channel.label}
                  </th>
                ))}
              </tr>
            </thead>
            {events.map((group) => (
              <tbody key={group.group}>
                <tr>
                  <th scope="colgroup" colSpan={4} className="bg-muted/50 px-4 py-2 text-caption font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.group}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.id} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 font-normal">
                      <span className="block text-body-sm font-medium">{row.label}</span>
                      <span className="block text-caption text-muted-foreground">{row.description}</span>
                    </th>
                    {channels.map((channel) => {
                      const locked = row.locked?.includes(channel.id) ?? false;
                      return (
                        <td key={channel.id} className="px-2 py-3 text-center">
                          <span className="inline-flex items-center gap-1">
                            <Checkbox
                              aria-label={`${row.label} via ${channel.label}`}
                              checked={settings.matrix[row.id]?.[channel.id] ?? false}
                              disabled={locked}
                              onCheckedChange={(checked) => toggle(row.id, channel.id, checked === true)}
                            />
                            {locked && <Lock className="size-3 text-muted-foreground" aria-label="Always on" />}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </SettingsSection>
      <SettingsSection title="Email frequency" description="We bundle emails so we don't flood your inbox.">
        <RadioGroup value={settings.digest} onValueChange={(value) => setSettings({ ...settings, digest: String(value) })} aria-label="Email frequency">
          {[
            { value: "instant", label: "Instantly", text: "One email for every event" },
            { value: "hourly", label: "Hourly", text: "An hourly summary, if there's anything new" },
            { value: "daily", label: "Once a day", text: "At 6 PM, with everything that happened" },
          ].map((option) => (
            <label key={option.value} className="flex cursor-pointer items-start gap-3">
              <RadioGroupItem value={option.value} className="mt-0.5" />
              <span className="flex flex-col">
                <span className="text-body-sm font-medium">{option.label}</span>
                <span className="text-caption text-muted-foreground">{option.text}</span>
              </span>
            </label>
          ))}
        </RadioGroup>
      </SettingsSection>
      <SettingsSection title="Do not disturb" description="No phone notifications during these hours.">
        <label className="flex items-center gap-3 text-body-sm font-medium">
          <Switch checked={settings.quiet} onCheckedChange={(quiet) => setSettings({ ...settings, quiet })} />
          Turn on quiet hours
        </label>
        {settings.quiet && (
          <div className="flex flex-wrap items-center gap-2 text-body-sm">
            from
            {(["from", "to"] as const).map((key, index) => (
              <span key={key} className="flex items-center gap-2">
                {index === 1 && "to"}
                <Select items={hours} value={settings[key]} onValueChange={(value) => setSettings({ ...settings, [key]: String(value) })}>
                  <SelectTrigger size="sm" aria-label={key === "from" ? "Start" : "End"} className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {hours.map((hour) => (
                      <SelectItem key={hour.value} value={hour.value}>
                        {hour.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </span>
            ))}
          </div>
        )}
      </SettingsSection>
      <SettingsSaveBar dirty={dirty} saving={saving} onReset={() => setSettings(saved)} onSave={save} />
    </div>
  );
}

export { SettingsNotifications };
