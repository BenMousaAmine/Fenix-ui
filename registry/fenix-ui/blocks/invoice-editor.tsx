"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, Reorder, useDragControls } from "motion/react";
import { Download, GripVertical, Plus, Send, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { money } from "@/registry/fenix-ui/blocks/fintech-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";
import { Switch } from "@/registry/fenix-ui/ui/switch";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Line = { id: string; description: string; quantity: string; price: string; vat: string };

type Invoice = { number: string; date: string; due: string; client: string; vatNumber: string; address: string; lines: Array<Line>; withholding: boolean; notes: string };

const vatRates = [
  { value: "20", label: "20%" },
  { value: "10", label: "10%" },
  { value: "5", label: "5%" },
  { value: "0", label: "Exempt" },
];

function parse(value: string): number {
  return Number(value.replace(/,/g, "")) || 0;
}

function computeInvoice(invoice: Invoice) {
  const lines = invoice.lines.map((line) => ({ ...line, total: Math.round(parse(line.quantity) * parse(line.price) * 100) / 100 }));
  const taxable = lines.reduce((sum, line) => sum + line.total, 0);
  const byRate = new Map<string, number>();
  for (const line of lines) byRate.set(line.vat, (byRate.get(line.vat) ?? 0) + line.total);
  const vat = [...byRate.entries()].filter(([rate]) => rate !== "0").map(([rate, base]) => ({ rate, base, value: Math.round(base * Number(rate)) / 100 }));
  const vatTotal = vat.reduce((sum, item) => sum + item.value, 0);
  const withholding = invoice.withholding ? Math.round(taxable * 20) / 100 : 0;
  return { lines, taxable, vat, vatTotal, withholding, total: taxable + vatTotal, due: taxable + vatTotal - withholding };
}

let counter = 10;
const newLine = (): Line => ({ id: `l${(counter += 1)}`, description: "", quantity: "1", price: "", vat: "20" });

const initialInvoice: Invoice = {
  number: "2026/048",
  date: "2026-11-27",
  due: "2026-12-27",
  client: "Example Studio LLC",
  vatNumber: "12-3456789",
  address: "123 Market Street, New York, NY 10001",
  lines: [
    { id: "l1", description: "Interface design, sprint 3", quantity: "1", price: "2,400", vat: "20" },
    { id: "l2", description: "Component development", quantity: "12", price: "85", vat: "20" },
    { id: "l3", description: "Font license, web use", quantity: "1", price: "180", vat: "20" },
  ],
  withholding: true,
  notes: "Payment by bank transfer within 30 days. Thank you!",
};

function LineRow({ line, total, index, onChange, onRemove, removable }: { line: Line; total: number; index: number; onChange: (patch: Partial<Line>) => void; onRemove: () => void; removable: boolean }) {
  const controls = useDragControls();
  return (
    <Reorder.Item value={line} dragListener={false} dragControls={controls} layout="position" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }} transition={spring.snappy} className="grid grid-cols-[auto_1fr_auto] items-start gap-2 rounded-2xl border border-border bg-card p-2 sm:grid-cols-[auto_1fr_4.5rem_6.5rem_7.5rem_7rem_auto] sm:items-center sm:border-0 sm:p-0">
      <button type="button" aria-label={`Move line ${index + 1}`} onPointerDown={(event) => controls.start(event)} className="mt-2 flex size-7 cursor-grab touch-none items-center justify-center rounded-md text-muted-foreground hover:bg-accent active:cursor-grabbing sm:mt-0">
        <GripVertical className="size-4" aria-hidden="true" />
      </button>
      <Input value={line.description} onChange={(event) => onChange({ description: event.target.value })} placeholder="Description" aria-label={`Line ${index + 1} description`} />
      <Button variant="ghost" size="icon-sm" aria-label={`Delete line ${index + 1}`} disabled={!removable} onClick={onRemove} className="hover:text-danger-text sm:order-last">
        <Trash2 />
      </Button>
      <div className="col-span-3 grid grid-cols-[4.5rem_1fr_7.5rem] items-center gap-2 sm:col-span-4 sm:grid-cols-subgrid">
        <Input inputMode="decimal" value={line.quantity} onChange={(event) => onChange({ quantity: event.target.value.replace(/[^\d.,]/g, "") })} aria-label={`Line ${index + 1} quantity`} className="text-right tabular-nums" />
        <Input inputMode="decimal" value={line.price} onChange={(event) => onChange({ price: event.target.value.replace(/[^\d.,]/g, "") })} placeholder="0.00" aria-label={`Line ${index + 1} unit price`} className="text-right tabular-nums" />
        <Select items={vatRates} value={line.vat} onValueChange={(value) => onChange({ vat: String(value) })}>
          <SelectTrigger aria-label={`Line ${index + 1} tax`} className="w-full min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {vatRates.map((rate) => (
              <SelectItem key={rate.value} value={rate.value}>
                {rate.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <output className="col-span-3 text-right text-body-sm font-medium tabular-nums sm:col-span-1" aria-label={`Line ${index + 1} total`}>
          {money(total)}
        </output>
      </div>
    </Reorder.Item>
  );
}

type InvoiceEditorProps = {
  defaultInvoice?: Invoice;
  onDownload?: (invoice: Invoice) => void;
  onSend?: (invoice: Invoice) => Promise<void> | void;
  className?: string;
};

function InvoiceEditor({ defaultInvoice = initialInvoice, onDownload, onSend, className }: InvoiceEditorProps) {
  const id = useId();
  const [sending, setSending] = useState(false);
  const [invoice, setInvoice] = useState<Invoice>(defaultInvoice);
  const totals = computeInvoice(invoice);
  const set = (patch: Partial<Invoice>) => setInvoice((current) => ({ ...current, ...patch }));
  const setLine = (lineId: string, patch: Partial<Line>) => setInvoice((current) => ({ ...current, lines: current.lines.map((line) => (line.id === lineId ? { ...line, ...patch } : line)) }));

  const removeLine = (lineId: string) => {
    const position = invoice.lines.findIndex((line) => line.id === lineId);
    const removed = invoice.lines[position];
    if (!removed) return;
    set({ lines: invoice.lines.filter((line) => line.id !== lineId) });
    toast("Line deleted", { description: removed.description, action: { label: "Undo", onClick: () => setInvoice((current) => ({ ...current, lines: current.lines.toSpliced(position, 0, removed) })) } });
  };

  const send = async () => {
    if (!onSend) return;
    setSending(true);
    try {
      await onSend(invoice);
      toast.success(`Invoice sent to ${invoice.client}`);
    } catch {
      toast.error("Invoice not sent", { description: "Your draft is still here.", action: { label: "Try again", onClick: () => void send() } });
    } finally {
      setSending(false);
    }
  };

  const field = (key: "client" | "vatNumber" | "address" | "number" | "date" | "due", label: string, type = "text") => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`${id}-${key}`} className="text-footnote text-muted-foreground">
        {label}
      </label>
      <Input id={`${id}-${key}`} type={type} value={invoice[key]} onChange={(event) => set({ [key]: event.target.value })} />
    </div>
  );

  return (
    <section data-slot="invoice-editor" aria-label="New invoice" className={cn("flex flex-col gap-6 rounded-[2rem] border border-border bg-card p-5 sm:p-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-footnote text-muted-foreground">Draft</p>
          <h2 className="text-title">Invoice no. {invoice.number}</h2>
        </div>
        <div className="flex gap-2">
          {onDownload && (
            <Button variant="outline" onClick={() => onDownload(invoice)}>
              <Download />
              PDF
            </Button>
          )}
          {onSend && (
            <Button loading={sending} disabled={totals.taxable === 0 || !invoice.client.trim()} onClick={() => void send()}>
              <Send />
              Send
            </Button>
          )}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 text-body-sm font-medium">Customer</legend>
          {field("client", "Company name")}
          {field("vatNumber", "Tax ID")}
          {field("address", "Address")}
        </fieldset>
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 text-body-sm font-medium">Document</legend>
          {field("number", "Number")}
          <div className="grid grid-cols-2 gap-3">
            {field("date", "Date", "date")}
            {field("due", "Due date", "date")}
          </div>
        </fieldset>
      </div>
      <div className="flex flex-col gap-2">
        <div className="hidden grid-cols-[auto_1fr_4.5rem_6.5rem_7.5rem_7rem_auto] gap-2 px-0 text-caption text-muted-foreground sm:grid" aria-hidden="true">
          <span className="w-7" />
          <span>Description</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Price</span>
          <span>Tax</span>
          <span className="text-right">Total</span>
          <span className="w-8" />
        </div>
        <Reorder.Group axis="y" values={invoice.lines} onReorder={(lines) => set({ lines })} className="flex flex-col gap-2">
          <AnimatePresence initial={false}>
            {invoice.lines.map((line, index) => (
              <LineRow key={line.id} line={line} index={index} total={totals.lines[index]?.total ?? 0} removable={invoice.lines.length > 1} onChange={(patch) => setLine(line.id, patch)} onRemove={() => removeLine(line.id)} />
            ))}
          </AnimatePresence>
        </Reorder.Group>
        <Button variant="ghost" className="w-fit" onClick={() => set({ lines: [...invoice.lines, newLine()] })}>
          <Plus />
          Add line
        </Button>
      </div>
      <div className="grid gap-6 border-t border-border pt-5 md:grid-cols-[1fr_20rem]">
        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-3 text-body-sm">
            <Switch checked={invoice.withholding} onCheckedChange={(withholding) => set({ withholding })} />
            Apply 20% withholding tax
          </label>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-notes`} className="text-footnote text-muted-foreground">
              Notes
            </label>
            <Textarea id={`${id}-notes`} value={invoice.notes} onChange={(event) => set({ notes: event.target.value })} rows={3} />
          </div>
        </div>
        <dl className="flex flex-col gap-2 text-body-sm" aria-live="polite">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="tabular-nums">{money(totals.taxable)}</dd>
          </div>
          {totals.vat.map((item) => (
            <div key={item.rate} className="flex justify-between">
              <dt className="text-muted-foreground">
                Tax {item.rate}% on {money(item.base)}
              </dt>
              <dd className="tabular-nums">{money(item.value)}</dd>
            </div>
          ))}
          <div className="flex justify-between border-t border-border pt-2 font-medium">
            <dt>Invoice total</dt>
            <dd className="tabular-nums">{money(totals.total)}</dd>
          </div>
          <AnimatePresence initial={false}>
            {invoice.withholding && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={spring.snappy} className="flex justify-between overflow-hidden">
                <dt className="text-muted-foreground">Withholding tax 20%</dt>
                <dd className="tabular-nums">−{money(totals.withholding)}</dd>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="flex items-baseline justify-between rounded-2xl bg-fenix-blue-3 px-4 py-3 text-fenix-blue-11">
            <dt className="font-medium">Amount due</dt>
            <dd className="text-title-sm tabular-nums">{money(totals.due)}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export { computeInvoice, InvoiceEditor };
export type { Invoice };
