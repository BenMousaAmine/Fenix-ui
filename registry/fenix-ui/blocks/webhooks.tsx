"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Eye, EyeOff, Plus, RefreshCw, Send, Webhook } from "lucide-react";
import { cn } from "@/lib/utils";
import { deliveries as demoDeliveries, endpoints as demoEndpoints, webhookEvents, type Delivery, type WebhookEndpoint } from "@/registry/fenix-ui/blocks/saas-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/registry/fenix-ui/ui/dialog";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Switch } from "@/registry/fenix-ui/ui/switch";
import { toast } from "@/registry/fenix-ui/ui/toast";

let sequence = 100;

function secret(): string {
  const chars = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return `whsec_${Array.from(crypto.getRandomValues(new Uint8Array(24)), (byte) => chars[byte % chars.length]).join("")}`;
}

function StatusCode({ code }: { code: number | "…" }) {
  if (code === "…") return <Badge variant="secondary" size="sm">Sending</Badge>;
  return (
    <Badge variant={code < 300 ? "success" : code < 500 ? "warning" : "danger"} size="sm" className="font-mono">
      {code}
    </Badge>
  );
}

function CreateEndpoint({ open, onOpenChange, onCreate }: { open: boolean; onOpenChange: (open: boolean) => void; onCreate: (endpoint: WebhookEndpoint) => void }) {
  const id = useId();
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [events, setEvents] = useState<ReadonlySet<string>>(new Set(["order.created"]));
  const [touched, setTouched] = useState(false);
  const urlError = !/^https:\/\/[^\s/$.?#].[^\s]*$/i.test(url) ? "Enter a URL that starts with https://" : null;
  const eventsError = events.size === 0 ? "Choose at least one event." : null;
  const groups = Array.from(new Set(webhookEvents.map((event) => event.group)));

  const toggle = (value: string) =>
    setEvents((current) => {
      const next = new Set(current);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return next;
    });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    if (urlError || eventsError) return;
    onCreate({ id: `we${(sequence += 1)}`, url, description: description || "New endpoint", events: [...events], enabled: true, secret: secret(), successRate: 100 });
    setUrl("");
    setDescription("");
    setTouched(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogTitle>New endpoint</DialogTitle>
        <DialogDescription>We send a signed POST request every time one of the selected events happens.</DialogDescription>
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-url`} className="text-body-sm font-medium">
              Endpoint URL
            </label>
            <Input id={`${id}-url`} type="url" inputMode="url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://api.yoursite.example/webhooks" aria-invalid={touched && urlError ? true : undefined} aria-describedby={touched && urlError ? `${id}-url-error` : undefined} className="font-mono" />
            {touched && urlError && (
              <p id={`${id}-url-error`} className="text-footnote text-danger-text">
                {urlError}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-description`} className="text-body-sm font-medium">
              Description <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <Input id={`${id}-description`} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="E.g. Inventory sync" />
          </div>
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-1 flex w-full items-center justify-between text-body-sm font-medium">
              Events
              <button type="button" onClick={() => setEvents(events.size === webhookEvents.length ? new Set() : new Set(webhookEvents.map((event) => event.value)))} className="text-footnote font-normal text-primary hover:underline">
                {events.size === webhookEvents.length ? "Clear all" : "Select all"}
              </button>
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {groups.map((group) => (
                <div key={group} className="flex flex-col gap-2">
                  <p className="text-caption font-medium text-muted-foreground">{group}</p>
                  {webhookEvents
                    .filter((event) => event.group === group)
                    .map((event) => (
                      <label key={event.value} className="flex items-center gap-2 font-mono text-footnote">
                        <Checkbox checked={events.has(event.value)} onCheckedChange={() => toggle(event.value)} />
                        {event.value}
                      </label>
                    ))}
                </div>
              ))}
            </div>
            {touched && eventsError && <p className="text-footnote text-danger-text">{eventsError}</p>}
          </fieldset>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create endpoint</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Webhooks({ className }: { className?: string }) {
  const [endpoints, setEndpoints] = useState<Array<WebhookEndpoint>>(() => [...demoEndpoints]);
  const [deliveries, setDeliveries] = useState<Array<Delivery & { pending?: boolean }>>(() => [...demoDeliveries]);
  const [selected, setSelected] = useState(demoEndpoints[0]?.id ?? "");
  const [reveal, setReveal] = useState(false);
  const [fresh, setFresh] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [creating, setCreating] = useState(false);
  const endpoint = endpoints.find((item) => item.id === selected) ?? endpoints[0];
  const rows = deliveries.filter((delivery) => delivery.endpointId === endpoint?.id);

  const copySecret = async () => {
    if (!endpoint) return;
    try {
      await navigator.clipboard.writeText(endpoint.secret);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const retry = (delivery: Delivery) => {
    setDeliveries((current) => current.map((item) => (item.id === delivery.id ? { ...item, pending: true } : item)));
    window.setTimeout(() => {
      setDeliveries((current) => current.map((item) => (item.id === delivery.id ? { ...item, pending: false, status: 200, duration: 164, attempt: item.attempt + 1, time: "just now" } : item)));
      toast.success(`Event ${delivery.event} delivered`);
    }, 1100);
  };

  const sendTest = () => {
    if (!endpoint) return;
    const id = `d${(sequence += 1)}`;
    setDeliveries((current) => [{ id, endpointId: endpoint.id, event: endpoint.events[0] ?? "test", status: 0, duration: 0, time: "just now", attempt: 1, pending: true }, ...current]);
    window.setTimeout(() => setDeliveries((current) => current.map((item) => (item.id === id ? { ...item, pending: false, status: endpoint.successRate > 90 ? 200 : 500, duration: 131 } : item))), 900);
  };

  return (
    <section data-slot="webhooks" aria-label="Webhooks" className={cn("relative grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-[20rem_1fr]", className)}>
      <div className="flex flex-col border-b border-border lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-2 p-4">
          <h2 className="text-body font-medium">Endpoints</h2>
          <Button size="sm" onClick={() => setCreating(true)}>
            <Plus />
            Add
          </Button>
        </div>
        <ul className="flex flex-col gap-1 px-2 pb-2">
          <AnimatePresence initial={false}>
            {endpoints.map((item) => (
              <motion.li key={item.id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={spring.smooth}>
                <div className={cn("flex items-start gap-3 rounded-2xl p-2.5 transition-colors", item.id === endpoint?.id ? "bg-accent" : "hover:bg-accent/50")}>
                  <button type="button" aria-current={item.id === endpoint?.id ? "true" : undefined} onClick={() => { setSelected(item.id); setReveal(false); }} className="flex min-w-0 flex-1 flex-col gap-1 text-left outline-none focus-visible:underline">
                    <span className="truncate text-body-sm font-medium">{item.description}</span>
                    <span className="truncate font-mono text-caption text-muted-foreground">{item.url.replace("https://", "")}</span>
                    <span className="flex items-center gap-2 text-caption text-muted-foreground">
                      <span className={cn("size-1.5 rounded-full", !item.enabled ? "bg-fenix-gray-7" : item.successRate >= 95 ? "bg-fenix-green-9" : "bg-fenix-amber-9")} aria-hidden="true" />
                      {item.enabled ? `${item.successRate.toLocaleString("en-US")}% delivered` : "Disabled"} · {item.events.length} {item.events.length === 1 ? "event" : "events"}
                    </span>
                  </button>
                  <Switch checked={item.enabled} aria-label={`${item.enabled ? "Disable" : "Enable"} ${item.description}`} onCheckedChange={(enabled) => setEndpoints((current) => current.map((entry) => (entry.id === item.id ? { ...entry, enabled } : entry)))} />
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
      {endpoint ? (
        <div className="flex min-w-0 flex-col gap-5 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-1">
              <h3 className="flex items-center gap-2 text-body font-medium">
                <Webhook className="size-4 text-muted-foreground" aria-hidden="true" />
                {endpoint.description}
              </h3>
              <p className="break-all font-mono text-footnote text-muted-foreground">{endpoint.url}</p>
            </div>
            <Button variant="outline" size="sm" disabled={!endpoint.enabled} onClick={sendTest}>
              <Send />
              Send test event
            </Button>
          </div>
          {fresh === endpoint.id && (
            <p role="status" className="rounded-2xl bg-success-soft p-3 text-footnote text-success-text">
              Endpoint created. Copy the signing secret now: for security, it will only be shown masked after this.
            </p>
          )}
          <div className="flex flex-col gap-1.5">
            <span className="text-footnote font-medium text-muted-foreground">Signing secret</span>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-3 py-2">
              <code className="flex-1 truncate font-mono text-footnote">{reveal || fresh === endpoint.id ? endpoint.secret : `whsec_${"•".repeat(20)}`}</code>
              <button type="button" aria-label={reveal ? "Hide secret" : "Show secret"} onClick={() => setReveal((value) => !value)} className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
                {reveal ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
              <button type="button" aria-label={copied ? "Copied" : "Copy secret"} onClick={() => void copySecret()} className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-footnote font-medium text-muted-foreground">Events</span>
            <ul className="flex flex-wrap gap-1.5">
              {endpoint.events.map((event) => (
                <li key={event} className="rounded-lg bg-muted px-2 py-0.5 font-mono text-caption">
                  {event}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-footnote font-medium text-muted-foreground">Recent deliveries</h4>
            {rows.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-border p-6 text-center text-footnote text-muted-foreground">No deliveries yet. Try sending a test event.</p>
            ) : (
              <div className="relative overflow-x-auto rounded-2xl border border-border">
                <table className="w-full min-w-[32rem] text-left text-footnote">
                  <thead className="bg-muted/50 text-caption text-muted-foreground">
                    <tr>
                      <th scope="col" className="px-3 py-2 font-medium">Status</th>
                      <th scope="col" className="px-3 py-2 font-medium">Event</th>
                      <th scope="col" className="px-3 py-2 font-medium">Duration</th>
                      <th scope="col" className="px-3 py-2 font-medium">Time</th>
                      <th scope="col" className="px-3 py-2">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((delivery) => (
                      <tr key={delivery.id} className="border-t border-border">
                        <td className="px-3 py-2">
                          <StatusCode code={delivery.pending ? "…" : delivery.status} />
                        </td>
                        <td className="px-3 py-2 font-mono">{delivery.event}</td>
                        <td className="px-3 py-2 tabular-nums text-muted-foreground">{delivery.pending ? "—" : `${delivery.duration.toLocaleString("en-US", { useGrouping: "always" })} ms`}</td>
                        <td className="px-3 py-2 tabular-nums text-muted-foreground">
                          {delivery.time}
                          {delivery.attempt > 1 && <span className="ml-1.5">· attempt {delivery.attempt}</span>}
                        </td>
                        <td className="px-3 py-2 text-right">
                          {!delivery.pending && delivery.status >= 300 && (
                            <Button variant="ghost" size="xs" onClick={() => retry(delivery)}>
                              <RefreshCw />
                              Retry
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      ) : null}
      <CreateEndpoint
        open={creating}
        onOpenChange={setCreating}
        onCreate={(created) => {
          setEndpoints((current) => [created, ...current]);
          setSelected(created.id);
          setFresh(created.id);
          setCreating(false);
        }}
      />
    </section>
  );
}

export { Webhooks };
