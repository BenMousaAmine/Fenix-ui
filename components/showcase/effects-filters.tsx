"use client";

import { useState, type ReactNode } from "react";
import { motion, useMotionValue } from "motion/react";
import { Home, Mail, Plus, Settings, User } from "lucide-react";
import { AsciiArt } from "@/registry/fenix-ui/effects/ascii-art";
import { Dither } from "@/registry/fenix-ui/effects/dither";
import { FlutedGlass } from "@/registry/fenix-ui/effects/fluted-glass";
import { Gooey } from "@/registry/fenix-ui/effects/gooey";
import { MotionBlur } from "@/registry/fenix-ui/effects/motion-blur";
import { PixelateImage } from "@/registry/fenix-ui/effects/pixelate-image";
import { spring } from "@/registry/fenix-ui/lib/motion";

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-caption text-muted-foreground">{label}</span>
      <div className="relative isolate flex h-64 items-center justify-center overflow-hidden rounded-3xl border border-border bg-card">{children}</div>
    </div>
  );
}

const menu = [Home, Mail, User, Settings];

function GooeyMenu() {
  const [open, setOpen] = useState(false);
  return (
    <Gooey strength={9} className="flex h-full w-full items-center justify-center">
      <div className="relative flex size-56 items-center justify-center">
        {menu.map((Icon, index) => {
          const angle = (index / menu.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <motion.button
              key={index}
              type="button"
              aria-label={`Item ${index + 1}`}
              className="absolute flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground"
              animate={open ? { x: Math.cos(angle) * 80, y: Math.sin(angle) * 80 } : { x: 0, y: 0 }}
              transition={{ ...spring.release, delay: open ? index * 0.04 : 0 }}
            >
              <Icon className="size-5" />
            </motion.button>
          );
        })}
        <motion.button
          type="button"
          aria-label={open ? "Close the menu" : "Open the menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="relative z-10 flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground"
          animate={{ rotate: open ? 45 : 0 }}
          transition={spring.snappy}
        >
          <Plus className="size-6" />
        </motion.button>
      </div>
    </Gooey>
  );
}

function BlurDemo() {
  const x = useMotionValue(0);
  return (
    <div className="flex w-full flex-col items-center gap-3 px-6">
      <MotionBlur x={x} className="w-full">
        <div className="relative h-24 w-full overflow-hidden rounded-2xl bg-muted">
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.9}
            style={{ x }}
            className="absolute left-1/2 top-1/2 flex h-16 w-40 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-xl bg-primary text-body-sm font-medium text-primary-foreground active:cursor-grabbing"
          >
            Throw it sideways
          </motion.div>
        </div>
      </MotionBlur>
      <span className="text-footnote text-muted-foreground">The faster it moves, the more it blurs horizontally.</span>
    </div>
  );
}

export function EffectsFilters() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Frame label="dither · shader">
        <Dither className="absolute inset-0" />
        <span className="relative text-title-sm text-white">Dithering</span>
      </Frame>
      <Frame label="ascii-art · lit sphere">
        <AsciiArt className="absolute inset-0" />
      </Frame>
      <Frame label="pixelate-image · assembles pixel by pixel">
        <PixelateImage src="/showcase/landscape.svg" alt="Landscape at sunset" className="absolute inset-0" />
      </Frame>
      <Frame label="fluted-glass · ribbed glass">
        <FlutedGlass image="/showcase/landscape.svg" className="absolute inset-0" />
      </Frame>
      <Frame label="gooey · a menu that melts together">
        <GooeyMenu />
      </Frame>
      <Frame label="motion-blur · drag and let go">
        <BlurDemo />
      </Frame>
    </div>
  );
}
