"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer, SectionHeading } from "@/registry/fenix-ui/blocks/section-heading";
import { Pattern } from "@/registry/fenix-ui/effects/pattern";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";

type ContactChannel = { icon: LucideIcon; label: string; value: string; href: string };

type ContactProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  channels?: ReadonlyArray<ContactChannel>;
  topics?: ReadonlyArray<{ value: string; label: string }>;
  address?: string;
  onSend?: (message: { name: string; email: string; topic: string; text: string }) => Promise<void> | void;
  className?: string;
};

function Contact({
  eyebrow,
  title = "Let's talk",
  description = "Message us with a question, a demo request or a partnership idea. We reply within one business day.",
  channels = [
    { icon: Mail, label: "Email", value: "hello@fenix.example", href: "mailto:hello@fenix.example" },
    { icon: Phone, label: "Phone", value: "+1 (212) 555-0100", href: "tel:+12125550100" },
  ],
  topics = [
    { value: "sales", label: "Sales and pricing" },
    { value: "support", label: "Technical support" },
    { value: "partner", label: "Partnerships" },
    { value: "press", label: "Press" },
  ],
  address = "123 Market Street, New York, NY 10001",
  onSend,
  className,
}: ContactProps) {
  const id = useId();
  const [topic, setTopic] = useState<string | null>(topics[0]?.value ?? null);
  const [state, setState] = useState<"idle" | "loading" | "done" | "failed">("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState("loading");
    try {
      const message = { name: String(data.get("name") ?? ""), email: String(data.get("email") ?? ""), topic: topic ?? "", text: String(data.get("message") ?? "") };
      if (onSend) await onSend(message);
      else await new Promise((resolve) => setTimeout(resolve, 700));
      setState("done");
    } catch {
      setState("failed");
    }
  };

  return (
    <section data-slot="contact" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer className="grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} align="start" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a href={channel.href} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 outline-none transition-colors hover:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring/50">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-fenix-blue-3 text-fenix-blue-11">
                    <channel.icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-footnote text-muted-foreground">{channel.label}</span>
                    <span className="text-body-sm font-medium">{channel.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="relative isolate flex h-56 items-center justify-center overflow-hidden rounded-3xl border border-border bg-muted" role="img" aria-label={`Map: ${address}`}>
            <Pattern variant="grid" size={28} fade="radial" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,transparent_45%,color-mix(in_oklch,var(--fenix-blue-9)_18%,transparent)_45%,color-mix(in_oklch,var(--fenix-blue-9)_18%,transparent)_52%,transparent_52%)]" />
            <span className="flex flex-col items-center gap-2">
              <span className="relative flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow">
                <MapPin className="size-5" aria-hidden="true" />
                <span className="absolute inset-0 animate-ping rounded-full bg-primary/40 motion-reduce:animate-none" />
              </span>
              <span className="rounded-full bg-card px-3 py-1 text-footnote shadow-sm">{address}</span>
            </span>
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            {state === "done" ? (
              <motion.div key="done" role="status" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={spring.delight} className="flex min-h-96 flex-col items-center justify-center gap-3 text-center">
                <CheckCircle2 className="size-10 text-success-text" aria-hidden="true" />
                <h3 className="text-title">Message sent</h3>
                <p className="max-w-xs text-body-sm text-muted-foreground">Thanks! We&apos;ll get back to you within one business day.</p>
                <Button variant="outline" onClick={() => setState("idle")} className="mt-2">
                  Send another message
                </Button>
              </motion.div>
            ) : (
              <motion.form key="form" exit={{ opacity: 0 }} onSubmit={submit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor={`${id}-name`} className="text-body-sm font-medium">
                      Name
                    </label>
                    <Input id={`${id}-name`} name="name" autoComplete="name" required />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor={`${id}-email`} className="text-body-sm font-medium">
                      Email
                    </label>
                    <Input id={`${id}-email`} name="email" type="email" autoComplete="email" required />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span id={`${id}-topic`} className="text-body-sm font-medium">
                    Topic
                  </span>
                  <Select items={topics} value={topic} onValueChange={(value) => setTopic(value as string | null)}>
                    <SelectTrigger aria-labelledby={`${id}-topic`} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {topics.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor={`${id}-message`} className="text-body-sm font-medium">
                    Message
                  </label>
                  <Textarea id={`${id}-message`} name="message" required minLength={10} placeholder="Tell us what you need" className="min-h-32" />
                </div>
                {state === "failed" && (
                  <p role="alert" className="text-footnote text-danger-text">
                    We couldn&apos;t send your message. It&apos;s still here, try again.
                  </p>
                )}
                <Button type="submit" size="lg" loading={state === "loading"}>
                  Send message
                </Button>
                <p className="text-caption text-muted-foreground">By sending, you agree that your data will only be used to reply to you.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </BlockContainer>
    </section>
  );
}

export { Contact };
