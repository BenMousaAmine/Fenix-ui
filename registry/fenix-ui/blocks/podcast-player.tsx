"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { motion } from "motion/react";
import { Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaPlaceholder } from "@/registry/fenix-ui/blocks/media-placeholder";
import { episode as demo, timecode, type Chapter } from "@/registry/fenix-ui/blocks/social-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";

type Episode = { show: string; title: string; host: string; duration: number; seed: number; chapters: ReadonlyArray<Chapter> };

const speeds = [1, 1.25, 1.5, 2] as const;

function PodcastPlayer({ episode = demo, className }: { episode?: Episode; className?: string }) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<(typeof speeds)[number]>(1);
  const [hover, setHover] = useState<number | null>(null);
  const wave = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const bars = useMemo(() => {
    let seed = episode.seed;
    return Array.from({ length: 96 }, (_, index) => {
      seed = (seed * 16807) % 2147483647;
      const noise = seed / 2147483647;
      return Math.round((0.25 + 0.55 * Math.abs(Math.sin(index / 5)) * noise + 0.2 * noise) * 100) / 100;
    });
  }, [episode.seed]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setTime((value) => Math.min(episode.duration, value + 0.25 * speed * 8));
    }, 250);
    return () => window.clearInterval(timer);
  }, [playing, speed, episode.duration]);

  useEffect(() => {
    if (time >= episode.duration) setPlaying(false);
  }, [time, episode.duration]);

  const seekAt = (clientX: number) => {
    const rect = wave.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    setTime(ratio * episode.duration);
  };

  const skip = (seconds: number) => setTime((value) => Math.min(episode.duration, Math.max(0, value + seconds)));
  const progress = time / episode.duration;
  const chapterIndex = episode.chapters.reduce((found, chapter, index) => (chapter.time <= time ? index : found), 0);

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") skip(10);
    else if (event.key === "ArrowLeft") skip(-10);
    else if (event.key === "Home") setTime(0);
    else if (event.key === "End") setTime(episode.duration);
    else return;
    event.preventDefault();
  };

  return (
    <section data-slot="podcast-player" aria-label={`Podcast: ${episode.title}`} className={cn("flex flex-col gap-5 rounded-[2rem] border border-border bg-card p-5", className)}>
      <div className="flex gap-4">
        <motion.div animate={{ scale: playing ? 1 : 0.96 }} transition={spring.smooth} className="size-24 shrink-0 overflow-hidden rounded-2xl shadow-lg sm:size-28">
          <MediaPlaceholder seed={episode.seed} label={`Copertina di ${episode.show}`} />
        </motion.div>
        <div className="flex min-w-0 flex-col justify-center gap-1">
          <p className="text-caption font-semibold uppercase tracking-wider text-primary">{episode.show}</p>
          <h2 className="text-body font-semibold text-balance">{episode.title}</h2>
          <p className="text-footnote text-muted-foreground">{episode.host}</p>
          <p className="text-footnote text-muted-foreground" aria-live="polite">
            Capitolo: <span className="text-foreground">{episode.chapters[chapterIndex]?.title}</span>
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <div
          ref={wave}
          role="slider"
          tabIndex={0}
          aria-label="Posizione nell'episodio"
          aria-valuemin={0}
          aria-valuemax={Math.round(episode.duration)}
          aria-valuenow={Math.round(time)}
          aria-valuetext={`${timecode(time)} di ${timecode(episode.duration)}`}
          onKeyDown={onKey}
          onPointerDown={(event: PointerEvent<HTMLDivElement>) => {
            dragging.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            seekAt(event.clientX);
          }}
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            setHover((event.clientX - rect.left) / rect.width);
            if (dragging.current) seekAt(event.clientX);
          }}
          onPointerUp={() => (dragging.current = false)}
          onPointerLeave={() => setHover(null)}
          className="relative flex h-14 cursor-pointer touch-none items-center gap-[2px] rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {bars.map((height, index) => {
            const at = index / bars.length;
            return <span key={index} aria-hidden="true" className={cn("flex-1 rounded-full transition-colors", at < progress ? "bg-primary" : hover !== null && at < hover ? "bg-fenix-gray-8" : "bg-fenix-gray-6")} style={{ height: `${height * 100}%` }} />;
          })}
          {episode.chapters.slice(1).map((chapter) => (
            <span key={chapter.time} aria-hidden="true" className="absolute -bottom-1 h-1 w-1 -translate-x-1/2 rounded-full bg-foreground/50" style={{ left: `${(chapter.time / episode.duration) * 100}%` }} />
          ))}
          {hover !== null && (
            <span aria-hidden="true" className="pointer-events-none absolute -top-7 -translate-x-1/2 rounded-md bg-foreground px-1.5 py-0.5 text-caption tabular-nums text-background" style={{ left: `${hover * 100}%` }}>
              {timecode(hover * episode.duration)}
            </span>
          )}
        </div>
        <div className="flex justify-between text-caption tabular-nums text-muted-foreground">
          <span>{timecode(time)}</span>
          <span>−{timecode(episode.duration - time)}</span>
        </div>
      </div>
      <div className="flex items-center justify-center gap-4">
        <button type="button" onClick={() => setSpeed(speeds[(speeds.indexOf(speed) + 1) % speeds.length] ?? 1)} aria-label={`Velocità ${speed}x, cambia`} className="w-12 rounded-full py-1 text-footnote font-semibold tabular-nums text-muted-foreground hover:bg-accent hover:text-foreground">
          {speed}×
        </button>
        <button type="button" onClick={() => skip(-15)} aria-label="Indietro di 15 secondi" className="relative flex size-11 items-center justify-center rounded-full hover:bg-accent">
          <RotateCcw className="size-6" />
          <span className="absolute text-[9px] font-bold">15</span>
        </button>
        <motion.button type="button" whileTap={{ scale: 0.92 }} onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pausa" : "Riproduci"} className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          {playing ? <Pause className="size-6 fill-current" /> : <Play className="ml-0.5 size-6 fill-current" />}
        </motion.button>
        <button type="button" onClick={() => skip(30)} aria-label="Avanti di 30 secondi" className="relative flex size-11 items-center justify-center rounded-full hover:bg-accent">
          <RotateCw className="size-6" />
          <span className="absolute text-[9px] font-bold">30</span>
        </button>
        <span className="w-12" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1 border-t border-border pt-4">
        <h3 className="mb-1 text-footnote font-medium text-muted-foreground">Capitoli</h3>
        <ol className="flex flex-col">
          {episode.chapters.map((chapter, index) => (
            <li key={chapter.time}>
              <button type="button" aria-current={index === chapterIndex ? "true" : undefined} onClick={() => { setTime(chapter.time); setPlaying(true); }} className="flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left text-body-sm transition-colors hover:bg-accent/60 aria-[current=true]:bg-accent">
                <span className="w-12 font-mono text-caption tabular-nums text-muted-foreground">{timecode(chapter.time)}</span>
                <span className={cn("flex-1 truncate", index === chapterIndex && "font-medium")}>{chapter.title}</span>
                {index === chapterIndex && playing && (
                  <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
                    {[0, 1, 2].map((bar) => (
                      <motion.span key={bar} className="w-0.5 rounded-full bg-primary" animate={{ height: ["30%", "100%", "50%", "80%", "30%"] }} transition={{ duration: 0.9, repeat: Infinity, delay: bar * 0.15 }} />
                    ))}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className="text-caption text-muted-foreground">Audio dimostrativo: l&apos;avanzamento è simulato, più veloce del reale.</p>
    </section>
  );
}

export { PodcastPlayer };
