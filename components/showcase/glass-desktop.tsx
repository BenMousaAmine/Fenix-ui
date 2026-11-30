"use client";

import { useEffect, useRef } from "react";
import { Bell, Calendar, Camera, Flame, Image, Mail, MessageCircle, Music2, NotebookPen, Settings, Trash2 } from "lucide-react";
import { useDarkTheme } from "@/registry/fenix-ui/hooks/use-glass-filter";
import { GlassControlCenter } from "@/registry/fenix-ui/blocks/glass-control-center";
import { GlassDock, type GlassDockItem } from "@/registry/fenix-ui/blocks/glass-dock";
import { GlassMenuBar } from "@/registry/fenix-ui/blocks/glass-menu-bar";
import { GlassNowPlaying } from "@/registry/fenix-ui/blocks/glass-now-playing";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";
import { paintWallpaper, type GlassWallpaper } from "@/registry/fenix-ui/effects/glass-scene";
import { toast } from "@/registry/fenix-ui/ui/toast";

export function WallpaperCanvas({ kind, className }: { kind: GlassWallpaper; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const dark = useDarkTheme();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const context = canvas.getContext("2d");
      if (!context) return;
      context.scale(dpr, dpr);
      paintWallpaper(context, width, height, kind, dark);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [kind, dark]);
  return <canvas ref={ref} aria-hidden="true" className={className} />;
}

const dock: Array<GlassDockItem> = [
  { id: "mail", label: "Posta", icon: <Mail />, tile: "from-[oklch(0.72_0.15_240)] to-[oklch(0.55_0.2_262)] text-white", active: true, badge: 3 },
  { id: "calendario", label: "Calendario", icon: <Calendar />, tile: "from-white to-[oklch(0.94_0.01_262)] text-fenix-red-9" },
  { id: "note", label: "Note", icon: <NotebookPen />, tile: "from-[oklch(0.92_0.12_95)] to-[oklch(0.82_0.15_85)] text-fenix-gray-12", active: true },
  { id: "musica", label: "Musica", icon: <Music2 />, tile: "from-[oklch(0.7_0.22_15)] to-[oklch(0.58_0.24_350)] text-white", active: true },
  { id: "foto", label: "Foto", icon: <Image />, tile: "from-[oklch(0.8_0.15_160)] to-[oklch(0.62_0.17_190)] text-white" },
  { id: "messaggi", label: "Messaggi", icon: <MessageCircle />, tile: "from-[oklch(0.8_0.2_145)] to-[oklch(0.62_0.19_150)] text-white" },
  { id: "fotocamera", label: "Fotocamera", icon: <Camera />, tile: "from-[oklch(0.5_0.02_262)] to-[oklch(0.3_0.02_262)] text-white" },
  { id: "impostazioni", label: "Impostazioni", icon: <Settings />, tile: "from-[oklch(0.75_0.01_262)] to-[oklch(0.55_0.01_262)] text-white" },
  { id: "cestino", label: "Cestino", icon: <Trash2 />, tile: "from-white/80 to-white/50 text-fenix-gray-11" },
];

export function GlassDesktop() {
  const items = dock.map((item) => ({ ...item, onSelect: () => toast(`${item.label} aperta`) }));
  return (
    <div className="relative isolate overflow-hidden rounded-3xl">
      <WallpaperCanvas kind="dusk" className="absolute inset-0 -z-10 size-full" />
      <div className="flex min-h-[44rem] flex-col gap-5 p-3 sm:p-5">
        <GlassMenuBar logo={<Flame />} app="Note" />
        <div className="grid flex-1 items-start gap-5 lg:grid-cols-[19rem_minmax(0,1fr)_21rem]">
          <div className="flex flex-col gap-4">
            <GlassNowPlaying />
            <GlassSurface radius={22} optics={{ thickness: 18, bevel: 16, frost: 3, tint: 0.18 }} className="flex items-start gap-3 p-3.5" role="status">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-fenix-blue-9 text-white">
                <Bell className="size-4.5" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-body-sm font-semibold">Riunione tra 10 minuti</span>
                <span className="text-footnote text-foreground/75">Revisione del design · sala Vetro</span>
              </span>
            </GlassSurface>
          </div>
          <GlassSurface radius={26} optics={{ thickness: 30, bevel: 24, frost: 4, tint: 0.3 }} className="flex min-h-80 flex-col overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/20 px-4 py-3">
              <span className="size-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
              <span className="size-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
              <span className="size-3 rounded-full bg-[#28c840]" aria-hidden="true" />
              <span className="ml-3 text-footnote font-medium text-foreground/80">Idee per il lancio</span>
            </div>
            <div className="flex flex-col gap-3 p-5 text-body-sm">
              <p className="text-title-sm">Idee per il lancio</p>
              <p className="text-foreground/80">Il vetro funziona quando c&apos;è qualcosa dietro: uno sfondo ricco, una foto, del colore. Su un fondo piatto basta un materiale pieno.</p>
              <ul className="flex list-disc flex-col gap-1.5 pl-5 text-foreground/80">
                <li>Testo sempre sopra una tinta minima</li>
                <li>Un solo livello di vetro alla volta</li>
                <li>Ripiego solido con trasparenza ridotta</li>
              </ul>
            </div>
          </GlassSurface>
          <GlassControlCenter />
        </div>
        <GlassDock items={items} dividerAfter="impostazioni" label="Applicazioni" />
      </div>
    </div>
  );
}
