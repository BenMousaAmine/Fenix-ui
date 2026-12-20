"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { addDays, format, isWeekend, startOfDay } from "date-fns";
import { enUS as dateLocale } from "date-fns/locale";
import { enUS } from "react-day-picker/locale";
import { CalendarCheck2, Check, Clock, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Calendar } from "@/registry/fenix-ui/ui/calendar";
import { Input } from "@/registry/fenix-ui/ui/input";

type BookDemoProps = {
  title?: string;
  description?: string;
  benefits?: ReadonlyArray<string>;
  slots?: ReadonlyArray<string>;
  onBook?: (booking: { date: Date; time: string; name: string; email: string }) => Promise<void> | void;
  className?: string;
};

function isUnavailable(day: Date) {
  const today = startOfDay(new Date());
  return isWeekend(day) || day < addDays(today, 1) || day > addDays(today, 45);
}

function BookDemo({
  title = "Book a 30-minute demo",
  description = "We'll walk you through Fenix with your use cases and answer all your questions. No commitment.",
  benefits = ["Setup with your own sample data", "Migration time estimate", "Custom pricing for your team"],
  slots = ["9:30 AM", "10:30 AM", "11:30 AM", "2:00 PM", "3:00 PM", "4:30 PM"],
  onBook,
  className,
}: BookDemoProps) {
  const id = useId();
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "failed">("idle");

  const valid = date && time && name.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!valid || !date || !time) return;
    setState("loading");
    try {
      if (onBook) await onBook({ date, time, name, email });
      else await new Promise((resolve) => setTimeout(resolve, 700));
      setState("done");
    } catch {
      setState("failed");
    }
  };

  return (
    <section data-slot="book-demo" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-6">
          <h2 className="text-balance text-display-sm tracking-tight">{title}</h2>
          <p className="text-body-lg text-muted-foreground">{description}</p>
          <ul className="flex flex-col gap-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-body">
                <Check className="size-4 text-primary" aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-4 text-footnote text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden="true" />
              30 minutes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Video className="size-4" aria-hidden="true" />
              Video call
            </span>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <AnimatePresence mode="wait" initial={false}>
            {state === "done" && date && time ? (
              <motion.div key="done" role="status" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={spring.delight} className="flex min-h-[28rem] flex-col items-center justify-center gap-4 p-10 text-center">
                <span className="flex size-14 items-center justify-center rounded-full bg-success-soft text-success-text">
                  <CalendarCheck2 className="size-6" />
                </span>
                <h3 className="text-title">Demo confirmed</h3>
                <p className="max-w-sm text-body text-muted-foreground">
                  See you {format(date, "EEEE, MMMM d", { locale: dateLocale })} at {time}. We sent the invite to {email}.
                </p>
              </motion.div>
            ) : (
              <motion.form key="form" exit={{ opacity: 0 }} onSubmit={submit} className="grid gap-0 md:grid-cols-[auto_1fr]">
                <div className="border-b border-border p-4 md:border-b-0 md:border-r">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(next) => {
                      setDate(next);
                      setTime(null);
                    }}
                    locale={enUS}
                    disabled={isUnavailable}
                  />
                </div>
                <div className="flex flex-col gap-5 p-6">
                  <fieldset className="flex flex-col gap-3">
                    <legend className="text-body-sm font-medium">{date ? format(date, "EEEE, MMMM d", { locale: dateLocale }) : "Pick a day"}</legend>
                    <div className="grid grid-cols-3 gap-2">
                      {slots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          disabled={!date}
                          aria-pressed={time === slot}
                          onClick={() => setTime(slot)}
                          className="h-9 rounded-lg border border-border text-body-sm tabular-nums outline-none transition-colors hover:border-primary disabled:pointer-events-none disabled:opacity-40 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor={`${id}-name`} className="text-body-sm font-medium">
                      Full name
                    </label>
                    <Input id={`${id}-name`} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Emma Carter" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor={`${id}-email`} className="text-body-sm font-medium">
                      Work email
                    </label>
                    <Input id={`${id}-email`} type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@company.com" />
                  </div>
                  {state === "failed" && (
                    <p role="alert" className="text-footnote text-danger-text">
                      We couldn&apos;t book this time. Pick another one or try again.
                    </p>
                  )}
                  <Button type="submit" size="lg" disabled={!valid} loading={state === "loading"} className="mt-auto">
                    Confirm demo
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </BlockContainer>
    </section>
  );
}

export { BookDemo };
