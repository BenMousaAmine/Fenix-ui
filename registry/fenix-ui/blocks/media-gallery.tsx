"use client";

import { useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaPlaceholder } from "@/registry/fenix-ui/blocks/media-placeholder";
import { gallery, type Media } from "@/registry/fenix-ui/blocks/social-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/registry/fenix-ui/ui/dialog";

const ratio = { square: "aspect-square", portrait: "aspect-[3/4]", landscape: "aspect-[4/3]" } as const;

function MediaGallery({ items = gallery, className }: { items?: ReadonlyArray<Media>; className?: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const [zoom, setZoom] = useState(false);
  const current = index === null ? undefined : items[index];

  const go = (step: 1 | -1) => {
    if (index === null) return;
    setDirection(step);
    setZoom(false);
    setIndex((index + step + items.length) % items.length);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (zoom) return;
    if (info.offset.x < -80 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 80 || info.velocity.x > 400) go(-1);
  };

  return (
    <section data-slot="media-gallery" aria-label="Galleria" className={cn("flex flex-col gap-3", className)}>
      <ul className="columns-2 gap-2 sm:columns-3 [&>li]:mb-2">
        {items.map((item, itemIndex) => (
          <li key={item.seed} className="break-inside-avoid">
            <button type="button" onClick={() => { setIndex(itemIndex); setZoom(false); }} aria-label={`Apri ${item.label}`} className={cn("group/item relative block w-full overflow-hidden rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/60", ratio[item.ratio ?? "square"])}>
              <span className="block size-full transition-transform duration-[var(--fenix-duration-smooth)] ease-spring group-hover/item:scale-105 motion-reduce:transform-none">
                <MediaPlaceholder seed={item.seed} />
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-3 text-left text-caption font-medium text-white opacity-0 transition-opacity group-hover/item:opacity-100 group-focus-visible/item:opacity-100">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog open={current !== undefined} onOpenChange={(open) => !open && setIndex(null)}>
        {current && index !== null && (
          <DialogContent
            showCloseButton={false}
            data-material="solid"
            className="h-[min(48rem,92vh)] w-[min(72rem,100vw)] max-w-none grid-rows-[auto_1fr_auto] gap-0 overflow-hidden rounded-3xl bg-black p-0 text-white sm:max-w-none"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") go(1);
              if (event.key === "ArrowLeft") go(-1);
            }}
          >
            <div className="flex items-center gap-3 px-4 py-3">
              <DialogTitle className="truncate text-body-sm font-medium">{current.label}</DialogTitle>
              <DialogDescription className="text-caption tabular-nums text-white/60">
                {index + 1} di {items.length}
              </DialogDescription>
              <button type="button" aria-pressed={zoom} aria-label={zoom ? "Rimpicciolisci" : "Ingrandisci"} onClick={() => setZoom((value) => !value)} className="ml-auto flex size-9 items-center justify-center rounded-full hover:bg-white/15">
                {zoom ? <ZoomOut className="size-5" /> : <ZoomIn className="size-5" />}
              </button>
              <button type="button" aria-label="Chiudi" onClick={() => setIndex(null)} className="flex size-9 items-center justify-center rounded-full hover:bg-white/15">
                <X className="size-5" />
              </button>
            </div>
            <div className="relative min-h-0 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.div
                  key={current.seed}
                  custom={direction}
                  variants={{ enter: (dir: number) => ({ x: `${dir * 30}%`, opacity: 0 }), center: { x: 0, opacity: 1 }, exit: (dir: number) => ({ x: `${dir * -30}%`, opacity: 0 }) }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={spring.smooth}
                  drag={zoom ? true : "x"}
                  dragConstraints={zoom ? { left: -300, right: 300, top: -200, bottom: 200 } : { left: 0, right: 0 }}
                  dragElastic={zoom ? 0.1 : 0.6}
                  onDragEnd={onDragEnd}
                  className={cn("absolute inset-0 flex items-center justify-center p-4", zoom ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in")}
                  onDoubleClick={() => setZoom((value) => !value)}
                >
                  <motion.div animate={{ scale: zoom ? 2 : 1 }} transition={spring.smooth} className={cn("max-h-full max-w-full overflow-hidden rounded-xl", ratio[current.ratio ?? "square"], current.ratio === "portrait" ? "h-full" : "w-full")}>
                    <MediaPlaceholder seed={current.seed} label={current.label} />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
              <button type="button" aria-label="Precedente" onClick={() => go(-1)} className="absolute left-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 backdrop-blur hover:bg-black/70">
                <ChevronLeft className="size-6" />
              </button>
              <button type="button" aria-label="Successiva" onClick={() => go(1)} className="absolute right-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 backdrop-blur hover:bg-black/70">
                <ChevronRight className="size-6" />
              </button>
            </div>
            <ul className="flex justify-center gap-1.5 overflow-x-auto px-4 py-3 [scrollbar-width:none]" aria-label="Miniature">
              {items.map((item, itemIndex) => (
                <li key={item.seed}>
                  <button type="button" aria-label={item.label} aria-current={itemIndex === index ? "true" : undefined} onClick={() => { setDirection(itemIndex > index ? 1 : -1); setIndex(itemIndex); setZoom(false); }} className={cn("block size-12 overflow-hidden rounded-lg transition-opacity", itemIndex === index ? "ring-2 ring-white" : "opacity-50 hover:opacity-100")}>
                    <MediaPlaceholder seed={item.seed} />
                  </button>
                </li>
              ))}
            </ul>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}

export { MediaGallery };
