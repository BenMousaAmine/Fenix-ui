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
  { id: "name", label: "Nome", required: true, aliases: ["nome", "name", "cliente", "ragione sociale"], validate: (value) => (value.trim() ? null : "Manca il nome") },
  { id: "email", label: "Email", required: true, aliases: ["email", "e-mail", "mail"], validate: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? null : "Email non valida") },
  { id: "phone", label: "Telefono", aliases: ["telefono", "phone", "cellulare", "tel"] },
  { id: "company", label: "Azienda", aliases: ["azienda", "company", "società"] },
  { id: "city", label: "Città", aliases: ["città", "citta", "city"] },
  { id: "mrr", label: "Ricavo mensile", aliases: ["mrr", "ricavo", "importo"], validate: (value) => (!value.trim() || !Number.isNaN(Number(value.replace(",", "."))) ? null : "Non è un numero") },
];

const sampleCsv = `Nome;E-mail;Telefono;Azienda;Città;Ricavo
Laura Fontana;laura@lumen.example;+39 333 1234567;Lumen;Milano;936
Paolo Ricci;paolo.ricci@orbitly;+39 347 7654321;Orbitly;Lisbona;152
Chiara Romano;chiara@nimbus.example;;Nimbus;Torino;390
;anna@vela.example;+39 320 1112233;Vela;Roma;0
Davide Lombardi;davide@tessera.example;+39 349 4445566;Tessera;Bologna;dieci
Martina Ricci;martina@halcyon.example;;Halcyon;Firenze;780`;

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
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = (text: string, fileName: string) => {
    const result = Papa.parse<Array<string>>(text.trim(), { skipEmptyLines: true });
    const [headers, ...rows] = result.data;
    if (!headers || rows.length === 0) {
      setError("Il file non contiene righe da importare.");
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
      setError("Carica un file .csv");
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

  useEffect(() => {
    if (step !== "done" || progress >= 100) return;
    const timer = window.setTimeout(() => setProgress((value) => Math.min(100, value + 12)), 120);
    return () => window.clearTimeout(timer);
  }, [step, progress]);

  const start = async () => {
    setProgress(0);
    setStep("done");
    await onImport?.(toImport.map((record) => record.record));
  };

  const downloadErrors = () => {
    const csv = Papa.unparse([["riga", "errori", ...fields.map((field) => field.label)], ...invalid.map((record) => [String(record.line), record.errors.join(", "), ...fields.map((field) => record.record[field.id] ?? "")])], { delimiter: ";" });
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "righe-con-errori.csv";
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
        <h1 className="text-title-lg">Importa clienti</h1>
        <ol className="flex flex-wrap items-center gap-2 text-footnote" aria-label="Passi">
          {["Carica il file", "Collega le colonne", "Controlla", "Importa"].map((label, index) => (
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
              <input ref={input} type="file" accept=".csv,text/csv" className="sr-only" aria-label="Scegli un file CSV" onChange={(event) => readFile(event.target.files?.[0])} />
              <button
                type="button"
                onClick={() => input.current?.click()}
                onDragOver={(event) => onDrag(event, "over")}
                onDragLeave={(event) => onDrag(event, "leave")}
                onDrop={(event) => onDrag(event, "drop")}
                className={cn("flex flex-col items-center gap-3 rounded-3xl border-2 border-dashed px-6 py-16 text-center outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", dragging ? "border-primary bg-fenix-blue-3/50" : "border-border hover:border-primary")}
              >
                <UploadCloud className={cn("size-10", dragging ? "text-primary" : "text-muted-foreground")} aria-hidden="true" />
                <span className="text-body font-medium">Trascina qui il file CSV o fai clic per sceglierlo</span>
                <span className="text-body-sm text-muted-foreground">Separatore virgola o punto e virgola, prima riga con i nomi delle colonne. Massimo 10.000 righe.</span>
              </button>
              {error && (
                <p role="alert" className="flex items-center gap-2 text-footnote text-danger-text">
                  <AlertCircle className="size-4" aria-hidden="true" />
                  {error}
                </p>
              )}
              <Button variant="outline" className="w-fit" onClick={() => load(sampleCsv, "clienti-esempio.csv")}>
                <FileSpreadsheet />
                Usa un file di esempio
              </Button>
            </>
          )}
          {step === "map" && parsed && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-body-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{parsed.fileName}</span> · {parsed.rows.length} righe · {parsed.headers.length} colonne
                </p>
                <Badge variant="soft">
                  <Wand2 />
                  {Object.keys(mapping).length} colonne collegate da sole
                </Badge>
              </div>
              <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {fields.map((field) => {
                  const column = mapping[field.id];
                  const sample = column ? parsed.rows.slice(0, 2).map((row) => row[parsed.headers.indexOf(column)]).filter(Boolean).join(", ") : "";
                  const options = [{ value: "", label: "Non importare" }, ...parsed.headers.map((header) => ({ value: header, label: header }))];
                  return (
                    <li key={field.id} className="grid items-center gap-3 px-4 py-3 sm:grid-cols-[10rem_1fr_14rem]">
                      <span className="text-body-sm font-medium">
                        {field.label}
                        {field.required && <span className="text-danger-text"> *</span>}
                      </span>
                      <span className="truncate text-caption text-muted-foreground">{sample ? `Es. ${sample}` : "Nessun dato"}</span>
                      <Select items={options} value={column ?? ""} onValueChange={(value) => setMapping((current) => { const next = { ...current }; if (value) next[field.id] = String(value); else delete next[field.id]; return next; })}>
                        <SelectTrigger size="sm" aria-label={`Colonna per ${field.label}`} className="w-full">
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
              {!requiredMapped && <p className="text-footnote text-danger-text">Collega le colonne obbligatorie per continuare.</p>}
              <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setStep("upload")}>
                  <ArrowLeft />
                  Cambia file
                </Button>
                <Button onClick={() => setStep("review")} disabled={!requiredMapped}>
                  Continua
                  <ArrowRight />
                </Button>
              </div>
            </>
          )}
          {step === "review" && parsed && (
            <>
              <div className="flex flex-wrap gap-3">
                <Badge variant="success">{records.length - invalid.length} righe valide</Badge>
                {invalid.length > 0 && <Badge variant="danger">{invalid.length} con errori</Badge>}
              </div>
              <div className="relative overflow-x-auto rounded-2xl border border-border bg-card">
                <table className="w-full min-w-[40rem] text-left text-body-sm">
                  <thead>
                    <tr className="border-b border-border text-footnote text-muted-foreground">
                      <th scope="col" className="px-3 py-2 font-medium">
                        Riga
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
                            {record.errors.length > 0 ? <AlertCircle className="size-3.5 text-danger-text" aria-label={record.errors.join(", ")} /> : <CheckCircle2 className="size-3.5 text-success-text" aria-label="Valida" />}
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
                  Salta le {invalid.length} righe con errori
                </label>
              )}
              <div className="flex justify-between">
                <Button variant="ghost" onClick={() => setStep("map")}>
                  <ArrowLeft />
                  Indietro
                </Button>
                <Button onClick={() => void start()} disabled={toImport.length === 0}>
                  Importa {toImport.length} clienti
                </Button>
              </div>
            </>
          )}
          {step === "done" && (
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-card px-6 py-12 text-center" role="status" aria-live="polite">
              {progress < 100 ? (
                <>
                  <p className="text-title-sm">Importazione in corso…</p>
                  <div className="w-full max-w-sm">
                    <Progress value={progress} aria-label="Avanzamento dell'importazione" />
                  </div>
                  <p className="text-footnote tabular-nums text-muted-foreground">{Math.round((progress / 100) * toImport.length)} di {toImport.length}</p>
                </>
              ) : (
                <>
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring.delight} className="flex size-14 items-center justify-center rounded-2xl bg-success-soft text-success-text">
                    <CheckCircle2 className="size-7" aria-hidden="true" />
                  </motion.span>
                  <p className="text-title">{toImport.length} clienti importati</p>
                  {skipInvalid && invalid.length > 0 && <p className="text-body-sm text-muted-foreground">{invalid.length} righe saltate per errori.</p>}
                  <div className="flex flex-wrap justify-center gap-2">
                    {skipInvalid && invalid.length > 0 && (
                      <Button variant="outline" onClick={downloadErrors}>
                        <Download />
                        Scarica le righe con errori
                      </Button>
                    )}
                    <Button onClick={() => { setStep("upload"); setParsed(null); }}>Importa un altro file</Button>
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
