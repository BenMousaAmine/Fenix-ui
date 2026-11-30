const shadows = [
  { token: "xs", className: "shadow-xs" },
  { token: "sm", className: "shadow-sm" },
  { token: "md", className: "shadow-md" },
  { token: "lg", className: "shadow-lg" },
  { token: "xl", className: "shadow-xl" },
  { token: "glow", className: "shadow-glow" },
  { token: "inner", className: "inset-shadow-sm" },
] as const;

export function Shadows() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-7">
        {shadows.map((shadow) => (
          <div
            key={shadow.token}
            className={`flex h-28 items-end rounded-xl bg-card p-3 ${shadow.className}`}
          >
            <span className="font-mono text-caption text-muted-foreground">{shadow.token}</span>
          </div>
        ))}
      </div>
      <p className="max-w-prose text-body-sm text-muted-foreground">
        Every shadow is made of several soft layers. In dark mode they get deeper and pick up a thin line of light from above
        instead of a border.
      </p>
    </div>
  );
}
