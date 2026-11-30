"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

type DeviceScreenProps = {
  width: number;
  height: number;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
};

function DeviceScreen({ width, height, interactive = false, className, children }: DeviceScreenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(entry.contentRect.width / width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [width]);
  return (
    <div ref={ref} data-slot="device-screen" className={cn("relative w-full overflow-hidden", className)} style={{ aspectRatio: `${width} / ${height}` }}>
      <div
        inert={!interactive}
        className="absolute left-0 top-0 origin-top-left overflow-hidden"
        style={{ width, height, transform: `scale(${scale ?? 1})`, visibility: scale ? "visible" : "hidden" }}
      >
        {children}
      </div>
    </div>
  );
}

function useTilt(strength: number) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(y, { stiffness: 160, damping: 20 });
  const rotateY = useSpring(x, { stiffness: 160, damping: 20 });
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * strength * 2);
    y.set(-((event.clientY - rect.top) / rect.height - 0.5) * strength * 1.4);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };
  return { rotateX, rotateY, onPointerMove, onPointerLeave };
}

export { DeviceScreen, useTilt };
