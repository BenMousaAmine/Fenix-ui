import { Apple, Bell, Play, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlockContainer } from "@/registry/fenix-ui/blocks/section-heading";
import { ScrollTilt } from "@/registry/fenix-ui/effects/scroll-tilt";

type AppDownloadProps = {
  title?: string;
  description?: string;
  rating?: string;
  iosHref?: string;
  androidHref?: string;
  className?: string;
};

function QrPattern() {
  const size = 21;
  const cells = Array.from({ length: size * size }, (_, index) => {
    const x = index % size;
    const y = Math.floor(index / size);
    const finder = (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
    if (finder) {
      const fx = x >= size - 7 ? x - (size - 7) : x;
      const fy = y >= size - 7 ? y - (size - 7) : y;
      return fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4);
    }
    return ((x * 7 + y * 13 + x * y) % 5) < 2;
  });
  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Codice QR di esempio per scaricare l'app" className="size-full" shapeRendering="crispEdges">
      {cells.map((on, index) => (on ? <rect key={index} x={index % size} y={Math.floor(index / size)} width={1} height={1} fill="currentColor" /> : null))}
    </svg>
  );
}

function PhoneScreen() {
  return (
    <div className="flex h-full flex-col gap-3 bg-background p-4 pt-10">
      <div className="flex items-center justify-between">
        <span className="text-title-sm">Oggi</span>
        <Bell className="size-4 text-muted-foreground" aria-hidden="true" />
      </div>
      <div className="rounded-2xl bg-primary p-4 text-primary-foreground">
        <p className="text-caption opacity-80">Incassato oggi</p>
        <p className="text-title tabular-nums">€ 3.482</p>
        <p className="text-caption opacity-80">+18% rispetto a ieri</p>
      </div>
      {["Ordine #2841", "Ordine #2840", "Reso #118", "Ordine #2839"].map((label, index) => (
        <div key={label} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
          <span className="size-8 rounded-lg" style={{ background: `oklch(0.75 0.12 ${200 + index * 40})` }} />
          <span className="flex flex-1 flex-col">
            <span className="text-footnote font-medium">{label}</span>
            <span className="text-caption text-muted-foreground">{index === 2 ? "In attesa" : "Pagato"}</span>
          </span>
          <span className="text-footnote tabular-nums">€ {(84 + index * 37).toLocaleString("it-IT", { useGrouping: "always" })}</span>
        </div>
      ))}
    </div>
  );
}

function AppDownload({
  title = "Il tuo negozio, in tasca",
  description = "Controlla vendite e ordini ovunque. Ricevi una notifica per ogni pagamento e rispondi ai clienti dal telefono.",
  rating = "4,8 · 3.500 valutazioni",
  iosHref = "#",
  androidHref = "#",
  className,
}: AppDownloadProps) {
  return (
    <section data-slot="app-download" className={cn("py-20 sm:py-28", className)}>
      <BlockContainer>
        <div className="relative isolate grid items-center gap-12 overflow-hidden rounded-[2rem] border border-border bg-muted/50 px-6 pt-12 sm:px-12 lg:grid-cols-2">
          <div aria-hidden="true" className="absolute -right-20 top-0 -z-10 size-[30rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--fenix-blue-9)_28%,transparent),transparent)]" />
          <div className="flex flex-col gap-6 lg:py-16">
            <h2 className="text-balance text-display-sm tracking-tight">{title}</h2>
            <p className="max-w-md text-body-lg text-muted-foreground">{description}</p>
            <span className="flex items-center gap-2 text-footnote text-muted-foreground">
              <Star className="size-4 fill-fenix-amber-9 text-fenix-amber-9" aria-hidden="true" />
              {rating}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a href={iosHref} className="inline-flex h-12 items-center gap-2.5 rounded-xl bg-fenix-black px-4 text-fenix-white outline-none transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50">
                <Apple className="size-6" aria-hidden="true" />
                <span className="flex flex-col leading-tight">
                  <span className="text-caption opacity-75">Scarica su</span>
                  <span className="text-body-sm font-semibold">App Store</span>
                </span>
              </a>
              <a href={androidHref} className="inline-flex h-12 items-center gap-2.5 rounded-xl bg-fenix-black px-4 text-fenix-white outline-none transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50">
                <Play className="size-5 fill-current" aria-hidden="true" />
                <span className="flex flex-col leading-tight">
                  <span className="text-caption opacity-75">Disponibile su</span>
                  <span className="text-body-sm font-semibold">Google Play</span>
                </span>
              </a>
              <div className="hidden items-center gap-3 rounded-xl border border-border bg-card p-2 pr-4 lg:flex">
                <span className="size-16 rounded-md bg-white p-1 text-black">
                  <QrPattern />
                </span>
                <span className="max-w-24 text-caption text-muted-foreground">Inquadra con la fotocamera</span>
              </div>
            </div>
          </div>
          <ScrollTilt angle={14} className="mx-auto w-full max-w-[18rem] self-end">
            <div className="relative mx-auto aspect-[9/19] w-full overflow-hidden rounded-t-[2.75rem] border-[10px] border-b-0 border-fenix-black bg-fenix-black shadow-2xl">
              <span aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-fenix-black" />
              <div className="size-full overflow-hidden rounded-t-[2rem]" role="img" aria-label="Schermata dell'app con gli incassi di oggi">
                <PhoneScreen />
              </div>
            </div>
          </ScrollTilt>
        </div>
      </BlockContainer>
    </section>
  );
}

export { AppDownload };
