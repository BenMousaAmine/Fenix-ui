"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from "motion/react";
import { cn } from "@/lib/utils";
import { gesture, spring } from "@/registry/fenix-ui/lib/motion";

type Direction = "left" | "right";

type SwipeDeckProps<T> = {
  items: ReadonlyArray<T>;
  renderItem: (item: T) => ReactNode;
  getKey: (item: T) => string;
  onSwipe?: (item: T, direction: Direction) => void;
  loop?: boolean;
  className?: string;
  label?: string;
};

const DISTANCE = 120;
const VELOCITY = 500;

function TopCard({ children, onDone }: { children: ReactNode; onDone: (direction: Direction) => void }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 0, 240], [-14, 0, 14]);
  const handleEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > DISTANCE || info.velocity.x > VELOCITY) onDone("right");
    else if (info.offset.x < -DISTANCE || info.velocity.x < -VELOCITY) onDone("left");
  };
  return (
    <motion.div
      className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
      style={{ x, rotate, zIndex: 10 }}
      drag="x"
      dragElastic={gesture.elastic}
      dragSnapToOrigin
      dragTransition={{ bounceStiffness: 400, bounceDamping: 28 }}
      onDragEnd={handleEnd}
    >
      {children}
    </motion.div>
  );
}

function SwipeDeck<T>({ items, renderItem, getKey, onSwipe, loop = true, className, label = "Pila di card: usa le frecce per scorrere" }: SwipeDeckProps<T>) {
  const [index, setIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<Direction>("right");
  const remaining = loop ? items.length : Math.max(0, items.length - index);
  const visible = Array.from({ length: Math.min(3, remaining) }, (_, offset) => items[(index + offset) % items.length]).filter((item): item is T => item !== undefined);

  const swipe = (direction: Direction) => {
    const current = visible[0];
    if (current === undefined) return;
    setExitDirection(direction);
    onSwipe?.(current, direction);
    setIndex((value) => value + 1);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") swipe("right");
    if (event.key === "ArrowLeft") swipe("left");
  };

  return (
    <div
      data-slot="swipe-deck"
      role="group"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={cn("relative rounded-3xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
    >
      <AnimatePresence initial={false} custom={exitDirection}>
        {visible
          .map((item, depth) => {
            const key = `${getKey(item)}-${index + depth}`;
            if (depth === 0) {
              return (
                <motion.div
                  key={key}
                  className="absolute inset-0"
                  custom={exitDirection}
                  variants={{
                    exit: (direction: Direction) => ({ x: direction === "right" ? 520 : -520, rotate: direction === "right" ? 18 : -18, opacity: 0, transition: spring.release }),
                  }}
                  initial={{ scale: 0.95, y: 12 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit="exit"
                  transition={spring.snappy}
                  style={{ zIndex: 10 }}
                >
                  <TopCard onDone={swipe}>{renderItem(item)}</TopCard>
                </motion.div>
              );
            }
            return (
              <motion.div
                key={key}
                className="pointer-events-none absolute inset-0"
                initial={false}
                animate={{ scale: 1 - depth * 0.05, y: depth * 14, opacity: 1 - depth * 0.25 }}
                transition={spring.snappy}
                style={{ zIndex: 10 - depth }}
                aria-hidden="true"
              >
                {renderItem(item)}
              </motion.div>
            );
          })
          .reverse()}
      </AnimatePresence>
    </div>
  );
}

export { SwipeDeck };
