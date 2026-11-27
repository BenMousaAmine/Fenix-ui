const styles = [
  { token: "display-lg", className: "text-display-lg", sample: "Dal solido al vetro" },
  { token: "display", className: "text-display", sample: "Un solo modo di muoversi" },
  { token: "display-sm", className: "text-display-sm", sample: "Fondamenta per web e app" },
  { token: "title-lg", className: "text-title-lg", sample: "Impostazioni del workspace" },
  { token: "title", className: "text-title", sample: "Movimenti di novembre" },
  { token: "title-sm", className: "text-title-sm", sample: "Metodo di pagamento" },
  { token: "body-lg", className: "text-body-lg", sample: "Il saldo si aggiorna in tempo reale dopo ogni movimento." },
  { token: "body", className: "text-body", sample: "Il saldo si aggiorna in tempo reale dopo ogni movimento." },
  { token: "body-sm", className: "text-body-sm", sample: "Il saldo si aggiorna in tempo reale dopo ogni movimento." },
  { token: "footnote", className: "text-footnote", sample: "Ultimo aggiornamento 2 minuti fa" },
  { token: "caption", className: "text-caption", sample: "IBAN · IT60 X054 2811 1010 0000 0123 456" },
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
        <p className="font-mono text-body tabular-nums">€ 12.480,00 · npx fenix-ui add table</p>
      </div>
    </div>
  );
}
