import { useId } from "react";
import { BarChart3, Bell, FileText, Home, Inbox, Search, Settings, Users } from "lucide-react";
import { cn } from "@/lib/utils";

type ProductMockProps = {
  variant?: "dashboard" | "table" | "editor";
  className?: string;
  label?: string;
};

const nav = [Home, Inbox, BarChart3, Users, FileText, Settings];

function Bar({ className }: { className?: string }) {
  return <span className={cn("block h-2 rounded-full bg-foreground/10", className)} />;
}

function DashboardBody() {
  const gradient = `mock-area-${useId().replace(/:/g, "")}`;
  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="grid grid-cols-3 gap-3">
        {[
          ["Ricavi", "€ 48.290", "+12%"],
          ["Clienti", "1.133", "+4%"],
          ["Conversione", "3,8%", "+0,6"],
        ].map(([label, value, delta]) => (
          <div key={label} className="min-w-0 rounded-lg border border-border bg-background p-3">
            <p className="truncate text-caption text-muted-foreground">{label}</p>
            <p className="mt-1 truncate text-body font-semibold tabular-nums">{value}</p>
            <p className="text-caption text-success-text">{delta}</p>
          </div>
        ))}
      </div>
      <div className="relative flex-1 overflow-hidden rounded-lg border border-border bg-background p-3">
        <p className="text-caption text-muted-foreground">Ultimi 30 giorni</p>
        <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-3/4 w-full">
          <defs>
            <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--primary)" stopOpacity="0.35" />
              <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 80 C 30 70, 50 75, 75 60 S 120 40, 150 48 S 200 20, 225 28 S 270 10, 300 14 L300 100 L0 100 Z" fill={`url(#${gradient})`} />
          <path d="M0 80 C 30 70, 50 75, 75 60 S 120 40, 150 48 S 200 20, 225 28 S 270 10, 300 14" fill="none" stroke="var(--primary)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="flex flex-col gap-2 rounded-lg border border-border bg-background p-3">
        {[0, 1, 2].map((row) => (
          <div key={row} className="flex items-center gap-3">
            <span className="size-5 rounded-full bg-fenix-blue-4" />
            <Bar className="w-1/3" />
            <Bar className="ml-auto w-12" />
          </div>
        ))}
      </div>
    </div>
  );
}

function TableBody() {
  return (
    <div className="flex flex-1 flex-col gap-3 p-4">
      <div className="flex items-center gap-2">
        <span className="h-7 w-40 rounded-md border border-border bg-background" />
        <span className="h-7 w-20 rounded-md bg-muted" />
        <span className="ml-auto h-7 w-24 rounded-md bg-primary" />
      </div>
      <div className="flex-1 overflow-hidden rounded-lg border border-border bg-background">
        {Array.from({ length: 7 }, (_, row) => (
          <div key={row} className={cn("flex items-center gap-4 border-b border-border px-3 py-2.5 last:border-b-0", row === 0 && "bg-muted/60")}>
            <span className="size-3 rounded-sm border border-border" />
            <Bar className={row === 0 ? "w-16 bg-foreground/20" : "w-24"} />
            <Bar className="w-14" />
            <span className={cn("ml-auto h-4 w-14 rounded-full", row === 0 ? "bg-transparent" : row % 3 === 0 ? "bg-warning-soft" : "bg-success-soft")} />
          </div>
        ))}
      </div>
    </div>
  );
}

function EditorBody() {
  return (
    <div className="flex flex-1 flex-col gap-3 p-6">
      <Bar className="h-4 w-2/3 bg-foreground/20" />
      <Bar className="w-full" />
      <Bar className="w-11/12" />
      <Bar className="w-4/5" />
      <div className="my-2 rounded-lg border-l-2 border-primary bg-fenix-blue-3/50 p-3">
        <Bar className="w-3/4 bg-fenix-blue-9/30" />
      </div>
      <Bar className="w-full" />
      <Bar className="w-5/6" />
      <div className="mt-auto flex items-center gap-2 rounded-lg border border-border bg-background p-2 shadow-sm">
        <span className="size-5 rounded-full bg-linear-to-br from-fenix-blue-9 to-fenix-blue-11" />
        <Bar className="w-1/2" />
        <span className="ml-auto h-6 w-14 rounded-md bg-primary" />
      </div>
    </div>
  );
}

function ProductMock({ variant = "dashboard", className, label = "Anteprima del prodotto" }: ProductMockProps) {
  return (
    <div role="img" aria-label={label} data-slot="product-mock" className={cn("flex aspect-[16/10] w-full select-none flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-xl", className)}>
      <div className="flex h-9 shrink-0 items-center gap-1.5 border-b border-border px-3">
        <span className="size-2.5 rounded-full bg-fenix-red-9" />
        <span className="size-2.5 rounded-full bg-fenix-amber-9" />
        <span className="size-2.5 rounded-full bg-fenix-green-9" />
        <span className="mx-auto flex h-5 w-1/3 items-center gap-1.5 rounded-md bg-muted px-2 text-muted-foreground">
          <Search className="size-3" />
          <Bar className="h-1.5 w-1/2" />
        </span>
        <Bell className="size-3.5 text-muted-foreground" />
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="hidden w-12 shrink-0 flex-col items-center gap-3 border-r border-border py-3 text-muted-foreground sm:flex">
          {nav.map((Icon, index) => (
            <span key={index} className={cn("flex size-7 items-center justify-center rounded-md", index === 2 && "bg-accent text-foreground")}>
              <Icon className="size-3.5" />
            </span>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 bg-muted/40">{variant === "dashboard" ? <DashboardBody /> : variant === "table" ? <TableBody /> : <EditorBody />}</div>
      </div>
    </div>
  );
}

export { ProductMock };
