const steps = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32] as const;

export function Spacing() {
  return (
    <div className="flex flex-col gap-2.5">
      {steps.map((step) => (
        <div key={step} className="grid grid-cols-[3rem_4rem_minmax(0,1fr)] items-center gap-4">
          <span className="font-mono text-caption text-muted-foreground tabular-nums">{step}</span>
          <span className="font-mono text-caption text-muted-foreground tabular-nums">{step * 4}px</span>
          <div className="h-3 rounded-full bg-primary" style={{ width: `calc(var(--spacing) * ${step})` }} />
        </div>
      ))}
      <p className="mt-6 max-w-prose text-body-sm text-muted-foreground">
        Base di 4 px. Lo spazio tra le sezioni e il margine laterale crescono con lo schermo:{" "}
        <code className="font-mono">--fenix-section</code> e <code className="font-mono">--fenix-gutter</code>. Area di
        tocco minima <code className="font-mono">--fenix-target-min</code>, 44 px.
      </p>
    </div>
  );
}
