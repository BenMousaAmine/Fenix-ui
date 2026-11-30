"use client";

import { useEffect, useState } from "react";
import { Heart, Pause, Play, SkipBack, SkipForward, Volume1, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";
import { Slider } from "@/registry/fenix-ui/ui/slider";

export type GlassTrack = {
  title: string;
  artist: string;
  duration: number;
  artwork?: string;
};

const defaultTracks: ReadonlyArray<GlassTrack> = [
  { title: "Rifrazioni", artist: "Lago di Notte", duration: 214, artwork: "linear-gradient(135deg, oklch(0.62 0.22 262), oklch(0.7 0.21 340))" },
  { title: "Vetro soffiato", artist: "Officina Sonora", duration: 187, artwork: "linear-gradient(135deg, oklch(0.78 0.16 70), oklch(0.62 0.22 25))" },
  { title: "Onde lente", artist: "Marea", duration: 243, artwork: "linear-gradient(135deg, oklch(0.7 0.14 190), oklch(0.5 0.16 262))" },
];

function time(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

type GlassNowPlayingProps = {
  tracks?: ReadonlyArray<GlassTrack>;
  className?: string;
};

function GlassNowPlaying({ tracks = defaultTracks, className }: GlassNowPlayingProps) {
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(52);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(false);
  const [volume, setVolume] = useState(70);
  const track = tracks[index] ?? defaultTracks[0];
  const duration = track?.duration ?? 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setPosition((current) => Math.min(duration, current + 1)), 1000);
    return () => window.clearInterval(timer);
  }, [playing, duration]);

  const go = (step: number) => {
    setIndex((current) => (current + step + tracks.length) % tracks.length);
    setPosition(0);
  };

  if (!track) return null;
  const ended = position >= duration;

  return (
    <GlassSurface radius={28} optics={{ thickness: 26, bevel: 22, frost: 3, tint: 0.16 }} className={cn("flex w-full max-w-sm flex-col gap-4 p-4", className)} aria-label="In riproduzione" role="region">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="size-14 shrink-0 rounded-2xl shadow-md ring-1 ring-white/20" style={{ background: track.artwork }} />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-body-sm font-semibold">{track.title}</span>
          <span className="truncate text-footnote text-foreground/70">{track.artist}</span>
        </div>
        <button
          type="button"
          aria-pressed={liked}
          aria-label={liked ? "Togli dai preferiti" : "Aggiungi ai preferiti"}
          onClick={() => setLiked((current) => !current)}
          className="fenix-press flex size-9 items-center justify-center rounded-full outline-none hover:bg-white/15 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Heart className={cn("size-4.5", liked && "fill-fenix-pink-9 text-fenix-pink-9")} />
        </button>
      </div>
      <div className="flex flex-col gap-1">
        <Slider material="glass" value={position} max={duration} onValueChange={(next) => setPosition(Array.isArray(next) ? (next[0] ?? 0) : (next as number))} aria-label="Posizione nel brano" />
        <div className="flex justify-between font-mono text-caption tabular-nums text-foreground/70">
          <span>{time(position)}</span>
          <span>-{time(Math.max(0, duration - position))}</span>
        </div>
      </div>
      <div className="flex items-center justify-center gap-3">
        <button type="button" aria-label="Brano precedente" onClick={() => go(-1)} className="fenix-press flex size-10 items-center justify-center rounded-full outline-none hover:bg-white/15 focus-visible:ring-3 focus-visible:ring-ring/50">
          <SkipBack className="size-5 fill-current" />
        </button>
        <button
          type="button"
          aria-label={playing && !ended ? "Pausa" : "Riproduci"}
          onClick={() => {
            if (ended) setPosition(0);
            setPlaying((current) => !current || ended);
          }}
          className="fenix-press flex size-12 items-center justify-center rounded-full bg-foreground text-background shadow-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {playing && !ended ? <Pause className="size-5 fill-current" /> : <Play className="size-5 translate-x-px fill-current" />}
        </button>
        <button type="button" aria-label="Brano successivo" onClick={() => go(1)} className="fenix-press flex size-10 items-center justify-center rounded-full outline-none hover:bg-white/15 focus-visible:ring-3 focus-visible:ring-ring/50">
          <SkipForward className="size-5 fill-current" />
        </button>
      </div>
      <div className="flex items-center gap-2 text-foreground/70">
        <Volume1 className="size-4 shrink-0" aria-hidden="true" />
        <Slider material="glass" value={volume} onValueChange={(next) => setVolume(Array.isArray(next) ? (next[0] ?? 0) : (next as number))} aria-label="Volume" />
        <Volume2 className="size-4 shrink-0" aria-hidden="true" />
      </div>
    </GlassSurface>
  );
}

export { GlassNowPlaying };
