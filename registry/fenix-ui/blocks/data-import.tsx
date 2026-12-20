"use client";

import { useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import Papa from "papaparse";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Download, FileSpreadsheet, UploadCloud, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Checkbox } from "@/registry/fenix-ui/ui/checkbox";
import { Progress } from "@/registry/fenix-ui/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";

type TargetField = { id: string; label: string; required?: boolean; validate?: (value: string) => string | null; aliases: ReadonlyArray<string> };

const fields: ReadonlyArray<TargetField> = [
  { id: "name", label: "Name", required: true, aliases: ["name", "full name", "customer", "company name"], validate: (value) => (value.trim() ? null : "Name is missing") },
  { id: "email", label: "Email", required: true, aliases: ["email", "e-mail", "mail"], validate: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? null : "Invalid email") },
  { id: "phone", label: "Phone", aliases: ["phone", "telephone", "mobile", "tel"] },
  { id: "company", label: "Company", aliases: ["company", "organization", "business"] },
  { id: "city", label: "City", aliases: ["city", "town"] },
  { id: "mrr", label: "Monthly revenue", aliases: ["mrr", "revenue", "amount"], validate: (value) => (!value.trim() || !Number.isNaN(Number(value.replace(",", "."))) ? null : "Not a number") },
];

const sampleCsv = `Name;E-mail;Phone;Company;City;Revenue
Laura Fisher;laura@lumen.example;+1 (212) 555-0123;Lumen;New York;936
Paul Richards;paul.richards@orbitly;+1 (212) 555-0147;Orbitly;Lisbon;152
Claire Robinson;claire@nimbus.example;;Nimbus;Chicago;390
;anna@vela.example;+1 (212) 555-0162;Vela;San Francisco;0
David Lambert;david@tessera.example;+1 (212) 555-0175;Tessera;Austin;ten
Martina Reed;martina@halcyon.example;;Halcyon;Boston;780`;

type Step = "upload" | "map" | "review" | "done";

type Parsed = { fileName: string; headers: ReadonlyArray<string>; rows: ReadonlyArray<ReadonlyArray<string>> };

function autoMap(headers: ReadonlyArray<string>): Record<string, string> {
  const map: Record<string, string> = {};
  for (const field of fields) {
    const match = headers.find((header) => field.aliases.includes(header.trim().toLowerCase()));
    if (match) map[field.id] = match;
  }
  return map;
}

function DataImport({ onImport, className }: { onImport?: (rows: ReadonlyArray<Record<string, string>>) => Promise<void> | void; className?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>("upload");
  const [parsed, setParsed] = useState<Parsed | null>(null);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [skipInvalid, setSkipInvalid] = useState(true);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<"running" | "imported" | "failed">("running");
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = (text: string, fileName: string) => {
    const result = Papa.parse<Array<string>>(text.trim(), { skipEmptyLines: true });
    const [headers, ...rows] = result.data;
    if (!headers || rows.length === 0) {
      setError("The file has no rows to import.");
      return;
    }
    setError(null);
    setParsed({ fileName, headers, rows });
    setMapping(autoMap(headers));
    setStep("map");
  };

  const readFile = (file: File | undefined) => {
    if (!file) return;
    if (!/\.(csv|txt)$/i.test(file.name)) {
      setError("Upload a .csv file");
      return;
    }
    void file.text().then((text) => load(text, file.name));
  };

  const records = useMemo(() => {
    if (!parsed) return [];
    return parsed.rows.map((row, index) => {
      const record: Record<string, string> = {};
      const errors: Array<string> = [];
      for (const field of fields) {
        const column = mapping[field.id];
        const value = column ? (row[parsed.headers.indexOf(column)] ?? "") : "";
        record[field.id] = value;
        const message = field.validate?.(value) ?? null;
        if (column && message) errors.push(message);
      }
      return { line: index + 2, record, errors };
    });
  }, [parsed, mapping]);

  const invalid = records.filter((record) => record.errors.length > 0);
  const requiredMapped = fields.filter((field) => field.required).every((field) => mapping[field.id]);
  const toImport = skipInvalid ? records.filter((record) => record.errors.length === 0) : records;

  const imported = onImport ? result === "imported" : progress >= 100;

  useEffect(() => {
    if (onImport || step !== "done" || progress >= 100) return;
    const timer = window.setTimeout(() => setProgress((value) => Math.min(100, value + 12)), 120);
    return () => window.clearTimeout(timer);
  }, [onImport, step, progress]);

  const start = async () => {
    setProgress(0);
    setResult("running");
    setStep("done");
    if (!onImport) return;
    try {
      await onImport(toImport.map((record) => record.record));
      setResult("imported");
    } catch {
      setResult("failed");
    }
  };

  const downloadErrors = () => {
    const csv = Papa.unparse([["line", "errors", ...fields.map((field) => field.label)], ...invalid.map((record) => [String(record.line), record.errors.join(", "), ...fields.map((field) => record.record[field.id] ?? "")])], { delimiter: ";" });
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "rows-with-errors.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const onDrag = (event: DragEvent<HTMLButtonElement>, type: "over" | "leave" | "drop") => {
    event.preventDefault();
    setDragging(type === "over");
    if (type === "drop") readFile(event.dataTransfer.files[0]);
  };

  const stepIndex = ["upload", "map", "review", "done"].indexOf(step);

  return (
    <div data-slot="data-import" className={cn("mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-8 md:px-6", className)}>
      <div className="flex flex-col gap-2">
        <h1 className="text-title-lg">Import customers</h1>
        <ol className="flex flex-wrap items-center gap-2 text-footnote" aria-label="Steps">
          {["Upload the file", "Map the columns", "Review", "Import"].map((label, index) => (
            <li key={label} className="flex items-center gap-2">
              <span aria-current={index === stepIndex ? "step" : undefined} className={cn("flex size-6 items-center justify-center rounded-full text-caption font-semibold", index < stepIndex ? "bg-primary text-primary-foreground" : index === stepIndex ? "bg-fenix-blue-3 text-fenix-blue-11 ring-2 ring-primary" : "bg-muted text-muted-foreground")}>
                {index < stepIndex ? <CheckCircle2 className="size-3.5" aria-hidden="true" /> : index + 1}
              </span>
              <span className={cn(index === stepIndex ? "font-medium" : "text-muted-foreground")}>{label}</span>
              {index < 3 && <span className="h-px w-6 bg-border" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring.smooth} className="flex flex-col gap-6">
          {step === "upload" && (
            <>
              <input ref={input} type="file" accept=".csv,text/csv" className="sr-only" aria-label="Choose a CSV file" onChange={(event) => readFile(event.target.files?.[0])} />
              <button
                type="button"
                onClick={() => input.current?.click()}
                onDragOver={(event) => onDrag(event, "over")}
                onDragLeave={(event) => onDrag(event, "leave")}
                onDrop={(event) => onDrag(event, "drop")}
                className={cn("flex flex-col items-center gap-3 rounded-3xl border-2 border-dashed px-6 py-16 text-center outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", dragging ? "border-primary bg-fenix-blue-3/50" : "border-border hover:border-primary")}
              >
                <UploadCloud className={cn("size-10", dragging ? "text-primary" : "text-muted-foreground")} aria-hidden="true" />
                <span className="text-body font-medium">Drag your CSV file here or click to choose it</span>
                <span className="text-body-sm text-muted-foreground">Comma or semicolon separated, with column names in the first row. Up to 10,000 rows.</span>
              </button>
              {error && (
                <p role="alert" className="flex items-center gap-2 text-footnote text-danger-text">
                  <AlertCircle className="size-4" aria-hidden="true" />
                  {error}
                </p>
              )}
              <Button variant="outline" className="w-fit" onClick={() => load(sampleCsv, "sample-customers.csv")}>
                <FileSpreadsheet />
                Use a sample file
              </Button>
            </>
          )}
          {step === "map" && parsed && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-body-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{parsed.fileName}</span> · {parsed.rows.length} {parsed.rows.length === 1 ? "row" : "rows"} · {parsed.headers.length} {parsed.headers.length === 1 ? "column" : "columns"}
                </p>
                <Badge variant="soft">
                  <Wand2 />
                  {Object.keys(mapping).length} {Object.keys(mapping).length === 1 ? "column" : "columns"} mapped automatically
                </Badge>
              </div>
              <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {fields.map((field) => {
                  const column = mapping[field.id];
                  const sample = column ? parsed.rows.slice(0, 2).map((row) => row[parsed.headers.indexOf(column)]).filter(Boolean).join(", ") : "";
                  const options = [{ value: "", label: "Don't import" }, ...parsed.headers.map((header) => ({ value: header, label: header }))];
                  return (
                    <li key={field.id} className="grid items-center gap-3 px-4 py-3 sm:grid-cols-[10rem_1fr_14rem]">
                      <span className="text-body-sm font-medium">
                        {field.label}
                        {field.required && <span className="text-danger-text"> *</span>}
                      </span>
                      <span className="truncate text-caption text-muted-foreground">{sample ? `e.g. ${sample}` : "No data"}</span>
                      <Select items={options} value={column ?? ""} onValueChange={(value) => setMapping((current) => { const next = { ...current }; if (value) next[field.id] = String(value); else delete next[field.id]; return next; })}>
                        <SelectTrigger size="sm" aria-label={`Column for ${field.label}`} className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {options.map((option) => (
                            <SelectItem key={option.value || "none"} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </li>
                  );
                })}
              </ul>
              {!requiredMapped && <p className="text-footnote text-danger-text">Map the required columns to continue.</p>}
              <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setStep("upload")}>
                  <ArrowLeft />
                  Change file
                </Button>
                <Button onClick={() => setStep("review")} disabled={!requiredMapped}>
                  Continue
                  <ArrowRight />
                </Button>
              </div>
            </>
          )}
          {step === "review" && parsed && (
            <>
              <div className="flex flex-wrap gap-3">
                <Badge variant="success">{records.length - invalid.length} valid {records.length - invalid.length === 1 ? "row" : "rows"}</Badge>
                {invalid.length > 0 && <Badge variant="danger">{invalid.length} with errors</Badge>}
              </div>
              <div className="relative overflow-x-auto rounded-2xl border border-border bg-card">
                <table className="w-full min-w-[40rem] text-left text-body-sm">
                  <thead>
                    <tr className="border-b border-border text-footnote text-muted-foreground">
                      <th scope="col" className="px-3 py-2 font-medium">
                        Row
                      </th>
                      {fields.filter((field) => mapping[field.id]).map((field) => (
                        <th key={field.id} scope="col" className="px-3 py-2 font-medium">
                          {field.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((record) => (
                      <tr key={record.line} className={cn("border-b border-border last:border-b-0", record.errors.length > 0 && "bg-danger-soft/40")}>
                        <td className="px-3 py-2 tabular-nums text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            {record.errors.length > 0 ? <AlertCircle className="size-3.5 text-danger-text" aria-label={record.errors.join(", ")} /> : <CheckCircle2 className="size-3.5 text-success-text" aria-label="Valid" />}
                            {record.line}
                          </span>
                        </td>
                        {fields.filter((field) => mapping[field.id]).map((field) => {
                          const message = field.validate?.(record.record[field.id] ?? "");
                          return (
                            <td key={field.id} className={cn("max-w-48 truncate px-3 py-2", message && "font-medium text-danger-text")} title={message ?? undefined}>
                              {record.record[field.id] || <span className="text-muted-foreground">—</span>}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {invalid.length > 0 && (
                <label className="flex items-center gap-2 text-body-sm">
                  <Checkbox checked={skipInvalid} onCheckedChange={(checked) => setSkipInvalid(checked === true)} />
                  Skip {invalid.length === 1 ? "the row" : `the ${invalid.length} rows`} with errors
                </label>
              )}
              <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setStep("map")}>
                  <ArrowLeft />
                  Back
                </Button>
                <Button onClick={() => void start()} disabled={toImport.length === 0}>
                  Import {toImport.length} {toImport.length === 1 ? "customer" : "customers"}
                </Button>
              </div>
            </>
          )}
          {step === "done" && (
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-card px-6 py-12 text-center" role="status" aria-live="polite">
              {result === "failed" && (
                <>
                  <p className="text-title-sm">The import didn&apos;t finish</p>
                  <p className="max-w-sm text-body-sm text-muted-foreground">Some customers may already be in your list. Check it before you try again, your file is still here.</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button variant="outline" onClick={() => setStep("review")}>
                      Back to review
                    </Button>
                    <Button onClick={() => void start()}>Try again</Button>
                  </div>
                </>
              )}
              {result !== "failed" && !imported && (
                <>
                  <p className="text-title-sm">Importing…</p>
                  <div className="w-full max-w-sm">
                    <Progress value={onImport ? null : progress} aria-label="Import progress" />
                  </div>
                  <p className="text-footnote tabular-nums text-muted-foreground">{onImport ? `${toImport.length} ${toImport.length === 1 ? "customer" : "customers"}` : `${Math.round((progress / 100) * toImport.length)} of ${toImport.length}`}</p>
                </>
              )}
              {imported && (
                <>
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring.delight} className="flex size-14 items-center justify-center rounded-2xl bg-success-soft text-success-text">
                    <CheckCircle2 className="size-7" aria-hidden="true" />
                  </motion.span>
                  <p className="text-title">{toImport.length} {toImport.length === 1 ? "customer" : "customers"} imported</p>
                  {skipInvalid && invalid.length > 0 && <p className="text-body-sm text-muted-foreground">{invalid.length} {invalid.length === 1 ? "row" : "rows"} skipped due to errors.</p>}
                  <div className="flex flex-wrap justify-center gap-2">
                    {skipInvalid && invalid.length > 0 && (
                      <Button variant="outline" onClick={downloadErrors}>
                        <Download />
                        Download rows with errors
                      </Button>
                    )}
                    <Button onClick={() => { setStep("upload"); setParsed(null); }}>Import another file</Button>
                  </div>
                </>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export { DataImport };
