"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Captions, Gauge, Maximize, Minimize, Pause, PictureInPicture2, Play, Volume1, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { captions as demoCaptions, timecode } from "@/registry/fenix-ui/blocks/social-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";

type Cue = { start: number; end: number; text: string };

type VideoPlayerProps = {
  src?: string;
  poster?: string;
  title?: string;
  captions?: ReadonlyArray<Cue>;
  className?: string;
};

const rates = ["0.5", "1", "1.25", "1.5", "2"] as const;
const DEMO_DURATION = 20;

function drawDemo(canvas: HTMLCanvasElement, time: number) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const { width, height } = canvas;
  const hue = 250 + Math.sin(time / 4) * 40;
  const gradient = context.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, `hsl(${hue} 70% 18%)`);
  gradient.addColorStop(1, `hsl(${hue + 60} 70% 32%)`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);
  for (let index = 0; index < 7; index += 1) {
    const x = width * (0.5 + 0.38 * Math.sin(time * 0.6 + index * 1.7));
    const y = height * (0.5 + 0.32 * Math.cos(time * 0.45 + index * 2.1));
    const radius = height * (0.12 + 0.06 * Math.sin(time + index));
    const blob = context.createRadialGradient(x, y, 0, x, y, radius);
    blob.addColorStop(0, `hsl(${hue + index * 25} 90% 65% / 0.85)`);
    blob.addColorStop(1, `hsl(${hue + index * 25} 90% 65% / 0)`);
    context.fillStyle = blob;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }
  const fade = Math.min(1, Math.max(0, time < 3 ? time / 1.2 : (DEMO_DURATION - time) / 2));
  context.fillStyle = `rgb(255 255 255 / ${fade * 0.95})`;
  context.font = `600 ${Math.round(height * 0.09)}px system-ui, sans-serif`;
  context.textAlign = "center";
  context.fillText("Fenix Studio", width / 2, height * 0.48);
  context.font = `400 ${Math.round(height * 0.04)}px system-ui, sans-serif`;
  context.fillStyle = `rgb(255 255 255 / ${fade * 0.7})`;
  context.fillText("Come nasce un componente", width / 2, height * 0.58);
}

function VideoPlayer({ src, poster, title = "Come nasce un componente", captions = demoCaptions, className }: VideoPlayerProps) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(src ? 0 : DEMO_DURATION);
  const [buffered, setBuffered] = useState(src ? 0 : 1);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState<(typeof rates)[number]>("1");
  const [cc, setCc] = useState(true);
  const [full, setFull] = useState(false);
  const [visible, setVisible] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const [started, setStarted] = useState(false);
  const [flash, setFlash] = useState<"play" | "pause" | null>(null);

  const seek = useCallback(
    (value: number) => {
      const next = Math.min(duration, Math.max(0, value));
      if (video.current) video.current.currentTime = next;
      setTime(next);
    },
    [duration],
  );

  const toggle = useCallback(() => {
    setStarted(true);
    setPlaying((value) => !value);
  }, []);

  useEffect(() => {
    setFlash(playing ? "play" : started ? "pause" : null);
    const node = video.current;
    if (!node) return;
    if (playing) void node.play().catch(() => setPlaying(false));
    else node.pause();
  }, [playing, started]);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    node.volume = volume;
    node.muted = muted;
    node.playbackRate = Number(rate);
  }, [volume, muted, rate]);

  useEffect(() => {
    if (src || !playing) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      setTime((value) => Math.min(DEMO_DURATION, value + delta * Number(rate)));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [src, playing, rate]);

  useEffect(() => {
    if (!src && time >= DEMO_DURATION) setPlaying(false);
  }, [src, time]);

  useEffect(() => {
    if (!src && canvas.current) drawDemo(canvas.current, time);
  }, [src, time]);

  useEffect(() => {
    const sync = () => setFull(document.fullscreenElement === box.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  const wake = () => {
    setVisible(true);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setVisible(false), 2500);
  };

  useEffect(() => {
    if (!playing) setVisible(true);
    return () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, [playing]);

  const fullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await box.current?.requestFullscreen();
    } catch {
      setFull(false);
    }
  };

  const pip = async () => {
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else await video.current?.requestPictureInPicture();
    } catch {
      setPlaying((value) => value);
    }
  };

  const ratioAt = (clientX: number) => {
    const rect = track.current?.getBoundingClientRect();
    if (!rect) return 0;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  };

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("[role=menu], [role=slider]") && event.key !== " ") return;
    const key = event.key.toLowerCase();
    if (key === " " || key === "k") toggle();
    else if (key === "arrowright") seek(time + 5);
    else if (key === "arrowleft") seek(time - 5);
    else if (key === "arrowup") setVolume((value) => Math.min(1, value + 0.1));
    else if (key === "arrowdown") setVolume((value) => Math.max(0, value - 0.1));
    else if (key === "m") setMuted((value) => !value);
    else if (key === "f") void fullscreen();
    else if (key === "c") setCc((value) => !value);
    else return;
    event.preventDefault();
    wake();
  };

  const cue = cc ? captions.find((item) => time >= item.start && time < item.end) : undefined;
  const progress = duration ? time / duration : 0;
  const VolumeIcon = muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const pipAvailable = Boolean(src) && typeof document !== "undefined" && "pictureInPictureEnabled" in document;

  const button = "flex size-9 items-center justify-center rounded-full text-white outline-none transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white [&_svg]:size-5";

  return (
    <div
      ref={box}
      data-slot="video-player"
      role="region"
      aria-label={`Video: ${title}`}
      tabIndex={0}
      onKeyDown={onKey}
      onPointerMove={wake}
      onPointerLeave={() => playing && setVisible(false)}
      className={cn("group/player relative isolate aspect-video w-full overflow-hidden rounded-3xl bg-black text-white outline-none focus-visible:ring-3 focus-visible:ring-ring/60", !visible && playing && "cursor-none", full && "rounded-none", className)}
    >
      {src ? (
        <video
          ref={video}
          src={src}
          poster={poster}
          playsInline
          className="size-full object-contain"
          onClick={toggle}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          onProgress={(event) => {
            const ranges = event.currentTarget.buffered;
            if (ranges.length) setBuffered(ranges.end(ranges.length - 1) / (event.currentTarget.duration || 1));
          }}
          onEnded={() => setPlaying(false)}
        />
      ) : (
        <canvas ref={canvas} width={1280} height={720} className="size-full" onClick={toggle} role="img" aria-label="Video dimostrativo generato al momento" />
      )}
      <AnimatePresence>
        {flash && started && (
          <motion.span key={`${flash}-${playing}`} aria-hidden="true" initial={{ opacity: 0.9, scale: 0.6 }} animate={{ opacity: 0, scale: 1.3 }} transition={{ duration: 0.5 }} onAnimationComplete={() => setFlash(null)} className="pointer-events-none absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/50">
            {flash === "play" ? <Play className="size-9 fill-current" /> : <Pause className="size-9 fill-current" />}
          </motion.span>
        )}
      </AnimatePresence>
      {!started && (
        <button type="button" onClick={toggle} aria-label="Riproduci il video" className="absolute inset-0 flex items-center justify-center bg-black/20">
          <span data-material="liquid-regular" className="flex size-20 items-center justify-center rounded-full">
            <Play className="ml-1 size-9 fill-current" />
          </span>
        </button>
      )}
      <AnimatePresence>
        {cue && (
          <motion.p key={cue.text} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className={cn("pointer-events-none absolute inset-x-0 mx-auto w-fit max-w-[80%] rounded-md bg-black/75 px-3 py-1 text-center text-body-sm transition-[bottom] duration-200 sm:text-body", visible ? "bottom-20" : "bottom-6")} aria-live="polite">
            {cue.text}
          </motion.p>
        )}
      </AnimatePresence>
      <motion.div initial={false} animate={{ opacity: visible || !playing ? 1 : 0 }} transition={spring.snappy} className={cn("absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-linear-to-t from-black/80 via-black/40 to-transparent px-3 pb-2 pt-10", !visible && playing && "pointer-events-none")}>
        <div
          ref={track}
          role="slider"
          tabIndex={0}
          aria-label="Posizione nel video"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(time)}
          aria-valuetext={`${timecode(time)} di ${timecode(duration)}`}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              event.stopPropagation();
              seek(time + (event.key === "ArrowRight" ? 5 : -5));
            }
          }}
          onPointerDown={(event: PointerEvent<HTMLDivElement>) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            seek(ratioAt(event.clientX) * duration);
          }}
          onPointerMove={(event) => {
            setHover(ratioAt(event.clientX));
            if (event.buttons === 1) seek(ratioAt(event.clientX) * duration);
          }}
          onPointerLeave={() => setHover(null)}
          className="group/track relative flex h-4 cursor-pointer touch-none items-center outline-none"
        >
          <span className="relative h-1 w-full overflow-hidden rounded-full bg-white/25 transition-[height] group-hover/track:h-1.5 group-focus-visible/track:h-1.5">
            <span className="absolute inset-y-0 left-0 bg-white/40" style={{ width: `${buffered * 100}%` }} />
            {hover !== null && <span className="absolute inset-y-0 left-0 bg-white/30" style={{ width: `${hover * 100}%` }} />}
            <span className="absolute inset-y-0 left-0 bg-primary" style={{ width: `${progress * 100}%` }} />
          </span>
          <span aria-hidden="true" className="absolute size-3.5 -translate-x-1/2 scale-0 rounded-full bg-white shadow transition-transform group-hover/track:scale-100 group-focus-visible/track:scale-100" style={{ left: `${progress * 100}%` }} />
          {hover !== null && (
            <span aria-hidden="true" className="absolute bottom-6 -translate-x-1/2 rounded-md bg-black/85 px-1.5 py-0.5 text-caption tabular-nums" style={{ left: `${hover * 100}%` }}>
              {timecode(hover * duration)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button type="button" className={button} onClick={toggle} aria-label={playing ? "Pausa (k)" : "Riproduci (k)"}>
            {playing ? <Pause className="fill-current" /> : <Play className="fill-current" />}
          </button>
          <div className="group/volume flex items-center">
            <button type="button" className={button} onClick={() => setMuted((value) => !value)} aria-label={muted ? "Riattiva l'audio (m)" : "Disattiva l'audio (m)"}>
              <VolumeIcon />
            </button>
            <input type="range" min={0} max={1} step={0.05} value={muted ? 0 : volume} onChange={(event) => { setVolume(Number(event.target.value)); setMuted(false); }} aria-label="Volume" className="w-0 cursor-pointer accent-white opacity-0 transition-[width,opacity] duration-200 focus-visible:w-20 focus-visible:opacity-100 group-hover/volume:w-20 group-hover/volume:opacity-100" />
          </div>
          <span className="px-1 text-caption tabular-nums text-white/85">
            {timecode(time)} / {timecode(duration)}
          </span>
          <span className="flex-1" />
          <button type="button" className={cn(button, cc && "after:absolute after:bottom-1.5 after:h-0.5 after:w-4 after:rounded-full after:bg-primary relative")} aria-pressed={cc} onClick={() => setCc((value) => !value)} aria-label="Sottotitoli (c)">
            <Captions />
          </button>
          <button type="button" className={cn(button, "w-auto min-w-9 px-2 text-footnote font-semibold tabular-nums")} onClick={() => setRate(rates[(rates.indexOf(rate) + 1) % rates.length] ?? "1")} aria-label={`Velocità ${rate.replace(".", ",")}x, cambia`}>
            <Gauge className="mr-1 !size-4" aria-hidden="true" />
            {rate.replace(".", ",")}×
          </button>
          {pipAvailable && (
            <button type="button" className={button} onClick={() => void pip()} aria-label="Picture in picture">
              <PictureInPicture2 />
            </button>
          )}
          <button type="button" className={button} onClick={() => void fullscreen()} aria-label={full ? "Esci da schermo intero (f)" : "Schermo intero (f)"}>
            {full ? <Minimize /> : <Maximize />}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export { VideoPlayer };
