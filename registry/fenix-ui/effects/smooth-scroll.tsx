"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

type SmoothScrollProps = {
  children?: ReactNode;
  duration?: number;
};

function SmoothScroll({ children, duration = 1.1 }: SmoothScrollProps) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration, smoothWheel: true, autoRaf: true });
    return () => lenis.destroy();
  }, [duration]);
  return <>{children}</>;
}

export { SmoothScroll };
