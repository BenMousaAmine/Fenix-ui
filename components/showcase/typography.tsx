const styles = [
  { token: "display-lg", className: "text-display-lg", sample: "From solid to glass" },
  { token: "display", className: "text-display", sample: "One way to move" },
  { token: "display-sm", className: "text-display-sm", sample: "Foundations for web and apps" },
  { token: "title-lg", className: "text-title-lg", sample: "Workspace settings" },
  { token: "title", className: "text-title", sample: "November transactions" },
  { token: "title-sm", className: "text-title-sm", sample: "Payment method" },
  { token: "body-lg", className: "text-body-lg", sample: "Your balance updates in real time after every transaction." },
  { token: "body", className: "text-body", sample: "Your balance updates in real time after every transaction." },
  { token: "body-sm", className: "text-body-sm", sample: "Your balance updates in real time after every transaction." },
  { token: "footnote", className: "text-footnote", sample: "Last updated 2 minutes ago" },
  { token: "caption", className: "text-caption", sample: "IBAN · GB82 WEST 1234 5698 7654 32" },
] as const;

export function Typography() {
  return (
    <div className="flex flex-col">
      {styles.map((style) => (
        <div
          key={style.token}
          className="grid gap-2 border-t border-border py-5 first:border-t-0 md:grid-cols-[10rem_minmax(0,1fr)] md:items-baseline"
        >
          <span className="font-mono text-caption text-muted-foreground">{style.token}</span>
          <p className={`${style.className} min-w-0 text-balance`}>{style.sample}</p>
        </div>
      ))}
      <div className="grid gap-2 border-t border-border py-5 md:grid-cols-[10rem_minmax(0,1fr)] md:items-baseline">
        <span className="font-mono text-caption text-muted-foreground">mono</span>
        <p className="font-mono text-body tabular-nums">$12,480.00 · npx shadcn@latest add @fenix-ui/table</p>
      </div>
    </div>
  );
}
