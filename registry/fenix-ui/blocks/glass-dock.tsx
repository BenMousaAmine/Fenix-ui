"use client";

import { Fragment, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";

export type GlassDockItem = {
  id: string;
  label: string;
  icon: ReactNode;
  tile?: string;
  active?: boolean;
  badge?: number;
  onSelect?: () => void;
};

type GlassDockProps = {
  items: ReadonlyArray<GlassDockItem>;
  size?: number;
  magnification?: number;
  dividerAfter?: string;
  label?: string;
  className?: string;
};

type DockButtonProps = {
  item: GlassDockItem;
  mouseX: MotionValue<number>;
  size: number;
  magnification: number;
  still: boolean;
  focusable: boolean;
  register: (node: HTMLButtonElement | null) => void;
  onFocus: () => void;
};

function DockButton({ item, mouseX, size, magnification, still, focusable, register, onFocus }: DockButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const distance = useTransform(mouseX, (x) => {
    const rect = ref.current?.getBoundingClientRect();
    return rect && Number.isFinite(x) ? x - rect.left - rect.width / 2 : Infinity;
  });
  const target = useTransform(distance, [-size * 2.6, 0, size * 2.6], [size, size * magnification, size]);
  const scale = useSpring(target, { stiffness: 420, damping: 32, mass: 0.35 });
  const label = item.badge ? `${item.label}, ${item.badge} non letti` : item.label;

  return (
    <motion.button
      ref={(node) => {
        ref.current = node;
        register(node);
      }}
      type="button"
      aria-label={label}
      tabIndex={focusable ? 0 : -1}
      onFocus={onFocus}
      onClick={item.onSelect}
      className="group/dock relative flex shrink-0 flex-col items-center outline-none"
      style={{ width: still ? size : scale, height: still ? size : scale }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-full items-center justify-center rounded-[26%] bg-linear-to-b from-white/90 to-white/60 text-fenix-gray-12 shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_6px_16px_-6px_rgb(0_0_0/0.45)] ring-1 ring-black/5 transition-[box-shadow] duration-150 group-focus-visible/dock:ring-3 group-focus-visible/dock:ring-white/80 [&_svg]:size-[46%]",
          item.tile,
        )}
      >
        {item.icon}
      </span>
      {item.badge ? (
        <span aria-hidden="true" className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-fenix-red-9 px-1 text-caption font-semibold tabular-nums text-white ring-2 ring-white/70">
          {item.badge}
        </span>
      ) : null}
      <span
        aria-hidden="true"
        data-material="frosted-regular"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg px-2.5 py-1 text-footnote font-medium opacity-0 transition-[opacity,translate] duration-150 group-hover/dock:translate-y-0 group-hover/dock:opacity-100 group-focus-visible/dock:translate-y-0 group-focus-visible/dock:opacity-100"
      >
        {item.label}
      </span>
      {item.active && <span aria-hidden="true" className="absolute -bottom-2 size-1 rounded-full bg-white/90 shadow-[0_0_6px_rgb(255_255_255/0.8)]" />}
    </motion.button>
  );
}

function GlassDock({ items, size = 48, magnification = 1.55, dividerAfter, label = "Dock", className }: GlassDockProps) {
  const mouseX = useMotionValue(Infinity);
  const reduce = useReducedMotion();
  const [focused, setFocused] = useState(0);
  const [available, setAvailable] = useState<number | null>(null);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setAvailable(entry.contentRect.width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const fitted = available ? Math.max(20, Math.min(size, Math.floor((available - 22 - (items.length - 1 + (dividerAfter ? 2 : 0)) * 8 - (dividerAfter ? 9 : 0)) / items.length))) : size;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = items.length - 1;
    const next = event.key === "ArrowRight" ? Math.min(last, focused + 1) : event.key === "ArrowLeft" ? Math.max(0, focused - 1) : event.key === "Home" ? 0 : event.key === "End" ? last : null;
    if (next === null) return;
    event.preventDefault();
    setFocused(next);
    buttons.current[next]?.focus();
  };

  return (
    <div ref={frame} className="w-full">
      <GlassSurface
        role="toolbar"
        aria-label={label}
        radius={Math.round(fitted * 0.42 + 10)}
        optics={{ thickness: 20, bevel: 18, frost: 2.5, tint: 0.18, dispersion: 0.25 }}
        onMouseMove={(event) => mouseX.set(event.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        onKeyDown={onKeyDown}
        className={cn("mx-auto flex w-fit max-w-full items-end gap-2 overflow-visible px-2.5 pb-2.5", className)}
        style={{ height: fitted + 20, paddingTop: 10 }}
      >
        {items.map((item, index) => (
          <Fragment key={item.id}>
            <DockButton
              item={item}
              mouseX={mouseX}
              size={fitted}
              magnification={magnification}
              still={Boolean(reduce)}
              focusable={index === focused}
              register={(node) => {
                buttons.current[index] = node;
              }}
              onFocus={() => setFocused(index)}
            />
            {dividerAfter === item.id && index < items.length - 1 && <span aria-hidden="true" className="mx-1 w-px self-stretch bg-white/30" />}
          </Fragment>
        ))}
      </GlassSurface>
    </div>
  );
}

export { GlassDock };
