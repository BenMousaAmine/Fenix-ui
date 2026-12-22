"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

type Particle = { x: number; y: number; r: number; color: string; vx: number; vy: number };

type VanishInputProps = {
  placeholders: ReadonlyArray<string>;
  onSubmit?: (value: string) => void;
  label?: string;
  interval?: number;
  className?: string;
};

function VanishInput({ placeholders, onSubmit, label = "Ask anything", interval = 3000, className }: VanishInputProps) {
  const [value, setValue] = useState("");
  const [index, setIndex] = useState(0);
  const [vanishing, setVanishing] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (value || placeholders.length < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % placeholders.length), interval);
    return () => window.clearInterval(timer);
  }, [value, placeholders.length, interval]);

  useEffect(() => () => window.cancelAnimationFrame(frame.current), []);

  const explode = (text: string) => {
    const field = input.current;
    const node = canvas.current;
    const context = node?.getContext("2d", { willReadFrequently: true });
    if (!field || !node || !context) return;
    const rect = field.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    node.width = Math.round(rect.width * dpr);
    node.height = Math.round(rect.height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    const style = getComputedStyle(field);
    context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    context.fillStyle = style.color;
    context.textBaseline = "middle";
    context.fillText(text, parseFloat(style.paddingLeft), rect.height / 2);
    const data = context.getImageData(0, 0, node.width, node.height).data;
    const particles: Array<Particle> = [];
    const gap = Math.round(2 * dpr);
    for (let y = 0; y < node.height; y += gap) {
      for (let x = 0; x < node.width; x += gap) {
        const offset = (y * node.width + x) * 4;
        if ((data[offset + 3] ?? 0) > 120) {
          particles.push({ x: x / dpr, y: y / dpr, r: 1, color: `rgba(${data[offset]},${data[offset + 1]},${data[offset + 2]},1)`, vx: Math.random() * 2.4 + 0.6, vy: (Math.random() - 0.5) * 2.2 });
        }
      }
    }
    let life = 1;
    const tick = () => {
      context.clearRect(0, 0, rect.width, rect.height);
      life -= 0.025;
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy -= 0.03;
        context.globalAlpha = Math.max(0, life);
        context.fillStyle = particle.color;
        context.fillRect(particle.x, particle.y, particle.r * 1.6, particle.r * 1.6);
      });
      context.globalAlpha = 1;
      if (life > 0) frame.current = window.requestAnimationFrame(tick);
      else {
        context.clearRect(0, 0, rect.width, rect.height);
        setVanishing(false);
      }
    };
    frame.current = window.requestAnimationFrame(tick);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = value.trim();
    if (!text || vanishing) return;
    onSubmit?.(text);
    if (reduce) {
      setValue("");
      return;
    }
    setVanishing(true);
    explode(value);
    setValue("");
  };

  return (
    <form onSubmit={submit} data-slot="vanish-input" className={cn("relative flex h-12 w-full max-w-xl items-center overflow-hidden rounded-full border border-input bg-card shadow-sm transition-shadow focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/40", className)}>
      <canvas ref={canvas} aria-hidden="true" className={cn("pointer-events-none absolute inset-y-0 left-0 h-full", vanishing ? "opacity-100" : "opacity-0")} style={{ width: "100%" }} />
      <input
        ref={input}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        aria-label={label}
        className={cn("relative z-[1] h-full w-full bg-transparent pl-5 pr-14 text-body-sm pointer-coarse:text-body text-foreground outline-none", vanishing && "text-transparent")}
      />
      <AnimatePresence mode="wait" initial={false}>
        {!value && !vanishing && (
          <motion.span
            key={index}
            aria-hidden="true"
            initial={reduce ? false : { y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: -8, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute left-5 truncate pr-14 text-body-sm pointer-coarse:text-body text-muted-foreground"
          >
            {placeholders[index]}
          </motion.span>
        )}
      </AnimatePresence>
      <button
        type="submit"
        aria-label="Send"
        disabled={!value.trim()}
        className="fenix-press absolute right-1.5 z-[2] flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground outline-none transition-[scale,opacity] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-40"
      >
        <ArrowUp className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}

export { VanishInput };
