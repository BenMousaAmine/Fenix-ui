const radii = [
  { token: "xs", className: "rounded-xs" },
  { token: "sm", className: "rounded-sm" },
  { token: "md", className: "rounded-md" },
  { token: "lg", className: "rounded-lg" },
  { token: "xl", className: "rounded-xl" },
  { token: "2xl", className: "rounded-2xl" },
  { token: "3xl", className: "rounded-3xl" },
  { token: "4xl", className: "rounded-4xl" },
  { token: "full", className: "rounded-full" },
] as const;

export function Radius() {
  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-9">
        {radii.map((radius) => (
          <div key={radius.token} className="flex flex-col gap-2">
            <div className={`aspect-square border border-fenix-blue-7 bg-fenix-blue-3 ${radius.className}`} />
            <span className="font-mono text-caption text-muted-foreground">{radius.token}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-8">
        <div className="rounded-3xl border border-border bg-card p-3 shadow-sm">
          <div className="rounded-[calc(var(--radius-3xl)-0.75rem)] bg-primary px-6 py-4 text-body-sm text-primary-foreground">
            Concentric radius
          </div>
        </div>
        <p className="max-w-prose text-body-sm text-muted-foreground">
          The whole scale derives from <code className="font-mono">--radius</code>. An element inside another uses the
          container radius minus the padding, the way Apple does it.
        </p>
      </div>
    </div>
  );
}
