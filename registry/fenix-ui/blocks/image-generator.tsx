"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Maximize2, Shuffle, Sparkles, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { hashOf } from "@/registry/fenix-ui/blocks/ai-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/registry/fenix-ui/ui/dialog";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Textarea } from "@/registry/fenix-ui/ui/textarea";
import { toast } from "@/registry/fenix-ui/ui/toast";

type Ratio = "1:1" | "4:3" | "16:9" | "9:16";
type Style = "Fotografico" | "Illustrazione" | "3D" | "Acquerello";
type Image = { id: string; seed: number; style: Style; ratio: Ratio; prompt: string };
type Batch = { id: string; prompt: string; images: Array<Image>; ready: boolean };

const ratios: Record<Ratio, string> = { "1:1": "aspect-square", "4:3": "aspect-[4/3]", "16:9": "aspect-video", "9:16": "aspect-[9/16]" };
const styles: ReadonlyArray<Style> = ["Fotografico", "Illustrazione", "3D", "Acquerello"];

function random(seed: number) {
  let value = seed || 1;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
}

function Art({ image, className }: { image: Image; className?: string }) {
  const id = useId().replace(/:/g, "");
  const next = random(image.seed);
  const base = Math.round(next() * 360);
  const blobs = Array.from({ length: image.style === "Illustrazione" ? 4 : 6 }, () => ({ x: Math.round(next() * 100), y: Math.round(next() * 100), r: Math.round(18 + next() * 34), hue: Math.round((base + next() * 140) % 360) }));
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" role="img" aria-label={image.prompt} className={cn("size-full", className)}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={`oklch(0.82 0.08 ${base})`} />
          <stop offset="1" stopColor={`oklch(0.42 0.12 ${(base + 60) % 360})`} />
        </linearGradient>
        <filter id={`${id}-soft`}>
          <feGaussianBlur stdDeviation={image.style === "Illustrazione" ? 0 : image.style === "3D" ? 1.5 : 6} />
        </filter>
        <filter id={`${id}-paper`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={image.seed % 100} />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.18 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <radialGradient id={`${id}-vignette`} cx="50%" cy="45%" r="75%">
          <stop offset="0.55" stopColor="black" stopOpacity="0" />
          <stop offset="1" stopColor="black" stopOpacity="0.45" />
        </radialGradient>
        {blobs.map((blob, index) => (
          <radialGradient key={index} id={`${id}-b${index}`} cx="35%" cy="30%" r="70%">
            <stop offset="0" stopColor={`oklch(0.92 0.08 ${blob.hue})`} />
            <stop offset="1" stopColor={`oklch(0.55 0.18 ${blob.hue})`} />
          </radialGradient>
        ))}
      </defs>
      <rect width="100" height="100" fill={`url(#${id}-bg)`} />
      <g filter={`url(#${id}-soft)`} opacity={image.style === "Acquerello" ? 0.8 : 1}>
        {blobs.map((blob, index) => (image.style === "Illustrazione" ? <rect key={index} x={blob.x - blob.r / 2} y={blob.y - blob.r / 2} width={blob.r} height={blob.r} rx={blob.r / 4} transform={`rotate(${blob.hue % 45} ${blob.x} ${blob.y})`} fill={`oklch(0.7 0.16 ${blob.hue})`} /> : <circle key={index} cx={blob.x} cy={blob.y} r={blob.r / 2} fill={image.style === "3D" ? `url(#${id}-b${index})` : `oklch(0.72 0.15 ${blob.hue})`} />))}
      </g>
      {image.style === "Acquerello" && <rect width="100" height="100" filter={`url(#${id}-paper)`} fill="white" />}
      {image.style === "Fotografico" && <rect width="100" height="100" fill={`url(#${id}-vignette)`} />}
    </svg>
  );
}

function Tile({ image, ready, onOpen, onVary }: { image: Image; ready: boolean; onOpen: () => void; onVary: () => void }) {
  return (
    <div className={cn("group/tile relative overflow-hidden rounded-2xl bg-muted", ratios[image.ratio])}>
      <motion.div className="size-full" initial={{ filter: "blur(24px) saturate(0.4)", scale: 1.1 }} animate={ready ? { filter: "blur(0px) saturate(1)", scale: 1 } : { filter: "blur(18px) saturate(0.6)", scale: 1.06 }} transition={{ duration: ready ? 0.9 : 2.2, ease: [0.22, 1, 0.36, 1] }}>
        <Art image={image} />
      </motion.div>
      {!ready && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span data-material="frosted-thin" className="flex items-center gap-1.5 rounded-full px-3 py-1 text-caption font-medium">
            <Sparkles className="size-3.5 motion-safe:animate-pulse" aria-hidden="true" />
            Genero…
          </span>
        </span>
      )}
      {ready && (
        <div className="absolute inset-x-2 bottom-2 flex justify-end gap-1 opacity-0 transition-opacity focus-within:opacity-100 group-hover/tile:opacity-100 pointer-coarse:opacity-100">
          {[
            { label: "Ingrandisci", icon: Maximize2, run: onOpen },
            { label: "Variazioni", icon: Shuffle, run: onVary },
            { label: "Scarica", icon: Download, run: () => toast.success("Immagine scaricata") },
          ].map((action) => (
            <button key={action.label} type="button" aria-label={action.label} onClick={action.run} data-material="frosted-thick" className="flex size-8 items-center justify-center rounded-lg">
              <action.icon className="size-4" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ImageGenerator({ defaultPrompt = "Un faro sulla scogliera al tramonto, nebbia leggera", className }: { defaultPrompt?: string; className?: string }) {
  const id = useId();
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [ratio, setRatio] = useState<Ratio>("1:1");
  const [style, setStyle] = useState<Style>("Fotografico");
  const [count, setCount] = useState(4);
  const [batches, setBatches] = useState<Array<Batch>>([]);
  const [open, setOpen] = useState<Image | null>(null);
  const busy = batches.some((batch) => !batch.ready);

  useEffect(() => {
    const pending = batches.find((batch) => !batch.ready);
    if (!pending) return;
    const timer = window.setTimeout(() => setBatches((current) => current.map((batch) => (batch.id === pending.id ? { ...batch, ready: true } : batch))), 2400);
    return () => window.clearTimeout(timer);
  }, [batches]);

  const generate = (text: string, base = hashOf(`${text}${style}${Date.now()}`)) => {
    const batchId = `b${base}`;
    setBatches((current) => [{ id: batchId, prompt: text, ready: false, images: Array.from({ length: count }, (_, index) => ({ id: `${batchId}-${index}`, seed: (base + index * 7919) % 2147483646, style, ratio, prompt: text })) }, ...current].slice(0, 4));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!prompt.trim() || busy) return;
    generate(prompt.trim());
  };

  return (
    <section data-slot="image-generator" aria-label="Generatore di immagini" className={cn("grid gap-6 rounded-[2rem] border border-border bg-card p-5 lg:grid-cols-[20rem_1fr]", className)}>
      <form onSubmit={submit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-prompt`} className="text-body-sm font-medium">
            Descrivi l&apos;immagine
          </label>
          <Textarea
            id={`${id}-prompt`}
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            rows={4}
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) event.currentTarget.form?.requestSubmit();
            }}
          />
        </div>
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-body-sm font-medium">Stile</legend>
          <div className="grid grid-cols-2 gap-2">
            {styles.map((item) => (
              <button key={item} type="button" aria-pressed={style === item} onClick={() => setStyle(item)} className="flex items-center gap-2 overflow-hidden rounded-xl border border-border p-1.5 pr-2 text-left text-footnote transition-colors aria-pressed:border-primary aria-pressed:bg-fenix-blue-3/40">
                <span className="size-8 shrink-0 overflow-hidden rounded-lg">
                  <Art image={{ id: item, seed: hashOf(item), style: item, ratio: "1:1", prompt: item }} />
                </span>
                {item}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-col gap-2">
          <span className="text-body-sm font-medium">Formato</span>
          <SegmentedControl value={ratio} onValueChange={setRatio} size="sm" aria-label="Formato">
            {(Object.keys(ratios) as Array<Ratio>).map((item) => (
              <SegmentedControlItem key={item} value={item}>
                {item}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-body-sm font-medium">Quante</span>
          <SegmentedControl value={String(count)} onValueChange={(value) => setCount(Number(value))} size="sm" aria-label="Numero di immagini">
            {["1", "2", "4"].map((item) => (
              <SegmentedControlItem key={item} value={item}>
                {item}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
        <Button type="submit" size="lg" loading={busy} disabled={!prompt.trim()}>
          <Wand2 />
          Genera
        </Button>
      </form>
      <div className="flex min-w-0 flex-col gap-6" aria-live="polite">
        {batches.length === 0 && (
          <div className="flex min-h-72 flex-1 flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-border p-6 text-center">
            <Sparkles className="size-6 text-muted-foreground" aria-hidden="true" />
            <p className="text-body-sm font-medium">Le immagini compariranno qui</p>
            <p className="text-footnote text-muted-foreground">Scrivi una descrizione e premi Genera, oppure Cmd + Invio.</p>
          </div>
        )}
        <AnimatePresence initial={false}>
          {batches.map((batch) => (
            <motion.div key={batch.id} layout initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={spring.smooth} className="flex flex-col gap-2">
              <p className="truncate text-footnote text-muted-foreground">{batch.prompt}</p>
              <div className={cn("grid gap-2", batch.images.length === 1 ? "grid-cols-1 sm:max-w-md" : "grid-cols-2", batch.images.length === 4 && batch.images[0]?.ratio !== "9:16" && "sm:grid-cols-4")}>
                {batch.images.map((image) => (
                  <Tile key={image.id} image={image} ready={batch.ready} onOpen={() => setOpen(image)} onVary={() => !busy && generate(batch.prompt, image.seed + 1)} />
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <Dialog open={open !== null} onOpenChange={(next) => !next && setOpen(null)}>
        {open && (
          <DialogContent className="max-w-3xl overflow-hidden p-0">
            <div className={cn("w-full", ratios[open.ratio], open.ratio === "9:16" && "mx-auto max-h-[80vh] w-auto")}>
              <Art image={open} />
            </div>
            <div className="flex flex-col gap-1 p-4">
              <DialogTitle className="text-body-sm">{open.prompt}</DialogTitle>
              <DialogDescription className="text-caption">
                {open.style} · {open.ratio} · seme {open.seed}
              </DialogDescription>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}

export { ImageGenerator };
