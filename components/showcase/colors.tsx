const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

const scales = [
  { name: "blue", label: "Blu elettrico" },
  { name: "gray", label: "Neutri" },
] as const;

const semantic = [
  { bg: "background", fg: "foreground" },
  { bg: "card", fg: "card-foreground" },
  { bg: "primary", fg: "primary-foreground" },
  { bg: "secondary", fg: "secondary-foreground" },
  { bg: "muted", fg: "muted-foreground" },
  { bg: "accent", fg: "accent-foreground" },
  { bg: "destructive", fg: "destructive-foreground" },
  { bg: "success", fg: "success-foreground" },
  { bg: "warning", fg: "warning-foreground" },
  { bg: "info", fg: "info-foreground" },
] as const;

const statuses = [
  { soft: "success-soft", text: "success-text", label: "Pagamento riuscito" },
  { soft: "warning-soft", text: "warning-text", label: "In revisione" },
  { soft: "danger-soft", text: "danger-text", label: "Carta rifiutata" },
  { soft: "info-soft", text: "info-text", label: "Nuova versione" },
] as const;

const charts = [1, 2, 3, 4, 5] as const;

export function Colors() {
  return (
    <div className="flex flex-col gap-12">
      {scales.map((scale) => (
        <div key={scale.name}>
          <h3 className="text-title-sm">{scale.label}</h3>
          <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-12">
            {steps.map((step) => (
              <div key={step} className="flex flex-col gap-1.5">
                <div
                  className="aspect-square rounded-md border border-border/60"
                  style={{ background: `var(--fenix-${scale.name}-${step})` }}
                />
                <span className="font-mono text-caption text-muted-foreground tabular-nums">{step}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div>
        <h3 className="text-title-sm">Ruoli semantici</h3>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {semantic.map((role) => (
            <div
              key={role.bg}
              className="flex h-24 flex-col justify-between rounded-lg border border-border p-3"
              style={{ background: `var(--${role.bg})`, color: `var(--${role.fg})` }}
            >
              <span className="text-title-sm">Aa</span>
              <span className="font-mono text-caption">{role.bg}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="text-title-sm">Stati</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {statuses.map((status) => (
              <span
                key={status.soft}
                className="rounded-full px-3 py-1 text-footnote font-medium"
                style={{ background: `var(--${status.soft})`, color: `var(--${status.text})` }}
              >
                {status.label}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-title-sm">Grafici</h3>
          <div className="mt-4 flex items-end gap-2">
            {charts.map((chart, index) => (
              <div key={chart} className="flex flex-col items-center gap-1.5">
                <div
                  className="w-10 rounded-t-md"
                  style={{ background: `var(--chart-${chart})`, height: `${40 + index * 14}px` }}
                />
                <span className="font-mono text-caption text-muted-foreground">{chart}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
