"use client";

import { useCallback, type PointerEvent, type PointerEventHandler } from "react";

export function usePointerVars<T extends HTMLElement>(onPointerMove?: PointerEventHandler<T>): PointerEventHandler<T> {
  return useCallback(
    (event: PointerEvent<T>) => {
      const element = event.currentTarget;
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      element.style.setProperty("--mx", `${x}px`);
      element.style.setProperty("--my", `${y}px`);
      element.style.setProperty("--px", (x / rect.width).toFixed(3));
      element.style.setProperty("--py", (y / rect.height).toFixed(3));
      onPointerMove?.(event);
    },
    [onPointerMove],
  );
}
