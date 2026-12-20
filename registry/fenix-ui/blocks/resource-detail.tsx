"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CreditCard, Globe, Mail, MessageSquare, MoreHorizontal, Pencil, RefreshCw, Send, Star, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { money, hueOf, initials, shortDate, team } from "@/registry/fenix-ui/blocks/app-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button, buttonVariants } from "@/registry/fenix-ui/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/registry/fenix-ui/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { Meter } from "@/registry/fenix-ui/ui/meter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";
import { toast } from "@/registry/fenix-ui/ui/toast";

type TimelineEntry = { id: string; author: string; text: string; time: string; kind: "comment" | "event" };

type Invoice = { id: string; date: string; amount: number; status: "paid" | "pending" };

type ResourceDetailProps = {
  name?: string;
  email?: string;
  website?: string;
  plan?: string;
  since?: string;
  mrr?: number;
  onEdit?: () => void;
  onExport?: () => void;
  onArchive?: () => void;
  className?: string;
};

const initialTimeline: ReadonlyArray<TimelineEntry> = [
  { id: "t1", author: "System", text: "Renewed the Business plan for 24 seats.", time: "today, 9:12 AM", kind: "event" },
  { id: "t2", author: "Mark Bennett", text: "Spoke with Laura: they want to add the inventory module in January.", time: "yesterday, 4:40 PM", kind: "comment" },
  { id: "t3", author: "System", text: "Payment of $936 received by card.", time: "Nov 1", kind: "event" },
  { id: "t4", author: "Sarah Collins", text: "Onboarding complete, they imported 4,800 products.", time: "Oct 12", kind: "comment" },
];

const invoices: ReadonlyArray<Invoice> = [
  { id: "INV-2026-118", date: "2026-11-01", amount: 936, status: "paid" },
  { id: "INV-2026-097", date: "2026-10-01", amount: 936, status: "paid" },
  { id: "INV-2026-081", date: "2026-09-01", amount: 858, status: "paid" },
  { id: "INV-2026-063", date: "2026-08-01", amount: 858, status: "pending" },
];

function Avatar({ name, size = "size-8" }: { name: string; size?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex shrink-0 items-center justify-center rounded-full text-caption font-medium text-white", size)} style={{ background: name === "System" ? "var(--fenix-gray-9)" : `oklch(0.6 0.15 ${hueOf(name)})` }}>
      {name === "System" ? <RefreshCw className="size-3.5" /> : initials(name)}
    </span>
  );
}

function ResourceDetail({ name = "Lumen Inc.", email = "laura@lumen.example", website = "lumen.example", plan = "Business", since = "2025-03-14", mrr = 936, onEdit, onExport, onArchive, className }: ResourceDetailProps) {
  const id = useId();
  const [timeline, setTimeline] = useState(() => [...initialTimeline]);
  const [comment, setComment] = useState("");
  const [starred, setStarred] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied");
    } catch {
      toast.error("Link not copied");
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = comment.trim();
    if (!text) return;
    setTimeline((current) => [{ id: `c${Date.now()}`, author: team[0]?.name ?? "You", text, time: "just now", kind: "comment" }, ...current]);
    setComment("");
  };

  return (
    <div data-slot="resource-detail" className={cn("flex flex-col", className)}>
      <div className="flex flex-wrap items-start gap-4 border-b border-border px-4 py-6 md:px-6">
        <span aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-2xl text-title-sm font-semibold text-white" style={{ background: `linear-gradient(135deg, oklch(0.65 0.16 ${hueOf(name)}), oklch(0.45 0.16 ${hueOf(name) + 40}))` }}>
          {initials(name)}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-title-lg">{name}</h1>
            <Badge variant="success" dot>
              Active
            </Badge>
            <Badge variant="outline">{plan}</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-footnote text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="size-3.5" aria-hidden="true" />
              {email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="size-3.5" aria-hidden="true" />
              {website}
            </span>
            <span>Customer since {shortDate(since)}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-pressed={starred} aria-label={starred ? "Remove from favorites" : "Add to favorites"} onClick={() => setStarred((value) => !value)}>
            <Star className={cn(starred && "fill-fenix-amber-9 text-fenix-amber-9")} />
          </Button>
          {onEdit && (
            <Button variant="outline" onClick={onEdit}>
              <Pencil />
              Edit
            </Button>
          )}
          <a href={`mailto:${email}`} className={buttonVariants()}>
            <Mail />
            Email
          </a>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" size="icon" aria-label="More actions" />}>
              <MoreHorizontal />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => void copyLink()}>Copy link</DropdownMenuItem>
              {onExport && <DropdownMenuItem onClick={onExport}>Export data</DropdownMenuItem>}
              {onArchive && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive" onClick={onArchive}>
                    Archive customer
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="grid gap-6 p-4 md:p-6 xl:grid-cols-[1fr_20rem]">
        <Tabs defaultValue="overview" className="min-w-0">
          <TabsList variant="line">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="flex flex-col gap-4 pt-2">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Monthly revenue", money(mrr)],
                ["Active seats", "24 of 30"],
                ["Open tickets", "2"],
              ].map(([label, value]) => (
                <Card key={label} className="gap-1 py-4">
                  <CardContent className="flex flex-col gap-1">
                    <span className="text-footnote text-muted-foreground">{label}</span>
                    <span className="text-title tabular-nums">{value}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Usage</CardTitle>
                <CardDescription>Current billing cycle</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Meter label="Seats" value={80} />
                <Meter label="Storage" value={46} />
                <Meter label="API calls" value={91} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="activity" className="flex flex-col gap-5 pt-2">
            <form onSubmit={submit} className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-3">
              <label htmlFor={`${id}-comment`} className="sr-only">
                Add a note
              </label>
              <Textarea id={`${id}-comment`} value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a note for the team…" className="min-h-20 border-0 bg-transparent shadow-none focus-visible:ring-0" />
              <div className="flex justify-end">
                <Button type="submit" size="sm" disabled={!comment.trim()}>
                  <Send />
                  Post
                </Button>
              </div>
            </form>
            <ol className="flex flex-col gap-5">
              <AnimatePresence initial={false}>
                {timeline.map((entry) => (
                  <motion.li key={entry.id} layout initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={spring.smooth} className="flex gap-3">
                    <Avatar name={entry.author} />
                    <div className={cn("flex min-w-0 flex-1 flex-col gap-1", entry.kind === "comment" && "rounded-2xl border border-border bg-card p-3")}>
                      <span className="flex flex-wrap items-center gap-2 text-footnote">
                        <span className="font-medium">{entry.author}</span>
                        <span className="text-muted-foreground">{entry.time}</span>
                        {entry.kind === "comment" && <MessageSquare className="size-3.5 text-muted-foreground" aria-label="Comment" />}
                      </span>
                      <p className="text-body-sm">{entry.text}</p>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
          </TabsContent>
          <TabsContent value="invoices" className="pt-2">
            <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {invoices.map((invoice) => (
                <li key={invoice.id} className="flex items-center gap-4 px-4 py-3">
                  <CreditCard className="size-4 text-muted-foreground" aria-hidden="true" />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-mono text-body-sm">{invoice.id}</span>
                    <span className="text-caption text-muted-foreground">{shortDate(invoice.date)}</span>
                  </span>
                  <Badge variant={invoice.status === "paid" ? "success" : "warning"} size="sm">
                    {invoice.status === "paid" ? "Paid" : "Pending"}
                  </Badge>
                  <span className="w-20 text-right text-body-sm tabular-nums">{money(invoice.amount)}</span>
                </li>
              ))}
            </ul>
          </TabsContent>
        </Tabs>
        <aside className="flex flex-col gap-4">
          <Card className="gap-0 py-0">
            <dl className="divide-y divide-border text-body-sm">
              {[
                ["Account owner", team[1]?.name ?? "—"],
                ["Country", "United States"],
                ["Industry", "E-commerce"],
                ["Employees", "50–200"],
                ["Tax ID", "12-3456789"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4 px-4 py-3">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="truncate text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <Card className="gap-3">
            <CardHeader>
              <CardTitle className="text-body">Contacts</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {["Laura Fisher", "Paul Richards"].map((person, index) => (
                <div key={person} className="flex items-center gap-3">
                  <Avatar name={person} />
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-body-sm font-medium">{person}</span>
                    <span className="truncate text-caption text-muted-foreground">{index === 0 ? "CEO" : "Finance"}</span>
                  </span>
                  <UserRound className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />
                </div>
              ))}
            </CardContent>
          </Card>
          <div className="flex flex-wrap gap-1.5">
            {["E-commerce", "Renews in January", "High priority"].map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

export { ResourceDetail };
