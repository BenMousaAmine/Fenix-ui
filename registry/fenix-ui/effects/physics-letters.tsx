"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type PhysicsLettersProps = {
  text: string;
  className?: string;
  letterClassName?: string;
  gravity?: number;
};

type Body = { x: number; y: number; vx: number; vy: number; w: number; h: number; dragging: boolean };

function PhysicsLetters({ text, className, letterClassName, gravity = 0.6 }: PhysicsLettersProps) {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const root = container.current;
    if (!root || !inView || reduce) return;
    const letters = Array.from(root.querySelectorAll<HTMLSpanElement>("[data-letter]"));
    const bounds = root.getBoundingClientRect();
    const bodies: Body[] = letters.map((letter) => {
      const rect = letter.getBoundingClientRect();
      return { x: rect.left - bounds.left, y: rect.top - bounds.top, vx: (Math.random() - 0.5) * 6, vy: -Math.random() * 6, w: rect.width, h: rect.height, dragging: false };
    });
    letters.forEach((letter) => {
      letter.style.position = "absolute";
      letter.style.left = "0";
      letter.style.top = "0";
    });
    let frame = 0;
    let pointer = { x: 0, y: 0, px: 0, py: 0, index: -1 };

    const step = () => {
      const width = root.clientWidth;
      const height = root.clientHeight;
      bodies.forEach((body, index) => {
        if (body.dragging) {
          body.vx = pointer.x - pointer.px;
          body.vy = pointer.y - pointer.py;
          body.x = pointer.x - body.w / 2;
          body.y = pointer.y - body.h / 2;
        } else {
          body.vy += gravity;
          body.vx *= 0.995;
          body.x += body.vx;
          body.y += body.vy;
          if (body.y + body.h > height) {
            body.y = height - body.h;
            body.vy *= -0.45;
            body.vx *= 0.9;
          }
          if (body.x < 0) {
            body.x = 0;
            body.vx *= -0.6;
          }
          if (body.x + body.w > width) {
            body.x = width - body.w;
            body.vx *= -0.6;
          }
        }
      });
      for (let i = 0; i < bodies.length; i += 1) {
        for (let j = i + 1; j < bodies.length; j += 1) {
          const a = bodies[i];
          const b = bodies[j];
          if (!a || !b) continue;
          const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
          const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
          if (overlapX <= 0 || overlapY <= 0) continue;
          const aShare = a.dragging ? 0 : b.dragging ? 1 : 0.5;
          const bShare = 1 - aShare;
          if (overlapX < overlapY) {
            const direction = a.x < b.x ? -1 : 1;
            a.x += direction * overlapX * aShare;
            b.x -= direction * overlapX * bShare;
            const average = (a.vx + b.vx) / 2;
            a.vx = average;
            b.vx = average;
          } else {
            const direction = a.y < b.y ? -1 : 1;
            a.y += direction * overlapY * aShare;
            b.y -= direction * overlapY * bShare;
            const average = (a.vy + b.vy) / 2;
            a.vy = average * 0.5;
            b.vy = average * 0.5;
          }
        }
      }
      bodies.forEach((body, index) => {
        body.x = Math.min(Math.max(body.x, 0), width - body.w);
        body.y = Math.min(body.y, height - body.h);
        const letter = letters[index];
        if (letter) letter.style.transform = `translate(${body.x}px, ${body.y}px) rotate(${body.dragging ? 0 : body.vx * 2}deg)`;
      });
      pointer = { ...pointer, px: pointer.x, py: pointer.y };
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    const toLocal = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const onDown = (event: PointerEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLSpanElement>("[data-letter]");
      if (!target) return;
      const index = letters.indexOf(target);
      const body = bodies[index];
      if (!body) return;
      const local = toLocal(event);
      pointer = { x: local.x, y: local.y, px: local.x, py: local.y, index };
      body.dragging = true;
      root.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      const local = toLocal(event);
      pointer.x = local.x;
      pointer.y = local.y;
    };
    const onUp = () => {
      const body = bodies[pointer.index];
      if (body) body.dragging = false;
      pointer.index = -1;
    };
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
    };
  }, [inView, reduce, gravity]);

  return (
    <div ref={container} data-slot="physics-letters" aria-label={text} className={cn("relative h-56 touch-none select-none overflow-hidden", className)}>
      <div aria-hidden="true" className="flex flex-wrap justify-center gap-x-1 pt-6">
        {Array.from(text).map((char, index) =>
          char === " " ? (
            <span key={index} className="w-4" />
          ) : (
            <span key={index} data-letter className={cn("inline-block cursor-grab will-change-transform active:cursor-grabbing", letterClassName)}>
              {char}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

export { PhysicsLetters };
