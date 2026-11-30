"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassSurface } from "@/registry/fenix-ui/components/glass-surface";
import { spring } from "@/registry/fenix-ui/lib/motion";

export type GlassNotification = {
  id: string;
  app: string;
  icon: ReactNode;
  tile: string;
  title: string;
  body: string;
  time: string;
};

type GlassNotificationsProps = {
  notifications: ReadonlyArray<GlassNotification>;
  onOpen?: (notification: GlassNotification) => void;
  className?: string;
};

const cardOptics = { thickness: 20, bevel: 18, frost: 4, tint: 0.24 };

function GlassNotifications({ notifications, onOpen, className }: GlassNotificationsProps) {
  const reduce = useReducedMotion();
  const [items, setItems] = useState(notifications);
  const [expanded, setExpanded] = useState(false);
  const transition = reduce ? { duration: 0 } : spring.smooth;
  const visible = expanded ? items : items.slice(0, 3);
  const dismiss = (id: string) => setItems((current) => current.filter((item) => item.id !== id));

  if (!items.length) {
    return <p className={cn("w-full max-w-sm py-6 text-center text-body-sm text-foreground/70", className)}>No new notifications</p>;
  }

  return (
    <section aria-label="Notifications" className={cn("flex w-full max-w-sm flex-col gap-2", className)}>
      <div className="flex h-8 items-center justify-between px-1">
        <span className="text-body-sm font-semibold">Notifications</span>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-1.5">
              <button type="button" onClick={() => setExpanded(false)} className="fenix-press rounded-full bg-white/30 px-3 py-1 text-caption font-medium outline-none ring-1 ring-white/30 focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-white/10 dark:ring-white/10">
                Show less
              </button>
              <button type="button" onClick={() => setItems([])} className="fenix-press rounded-full bg-white/30 px-3 py-1 text-caption font-medium outline-none ring-1 ring-white/30 focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-white/10 dark:ring-white/10">
                Clear all
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <motion.ol layout={!reduce} className="relative grid" style={{ paddingBottom: expanded ? 0 : Math.min(items.length - 1, 2) * 10 }}>
        <AnimatePresence initial={false}>
          {visible.map((item, index) => {
            const behind = !expanded && index > 0;
            return (
              <motion.li
                key={item.id}
                layout={!reduce}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: behind ? 1 - index * 0.25 : 1, scale: behind ? 1 - index * 0.05 : 1, y: behind ? index * 10 : 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.18 } }}
                transition={transition}
                style={{ zIndex: visible.length - index, gridArea: expanded ? undefined : "1 / 1" }}
                className={cn("group relative origin-bottom", expanded && "mb-2 last:mb-0")}
                aria-hidden={behind || undefined}
              >
                <GlassSurface radius={22} optics={cardOptics} className="flex gap-3 p-3.5">
                  <span aria-hidden="true" className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br shadow-sm [&_svg]:size-4.5", item.tile)}>
                    {item.icon}
                  </span>
                  <button
                    type="button"
                    tabIndex={behind ? -1 : 0}
                    onClick={() => (expanded || items.length === 1 ? onOpen?.(item) : setExpanded(true))}
                    className="flex min-w-0 flex-1 flex-col text-left outline-none focus-visible:underline"
                  >
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-caption font-semibold uppercase tracking-wide text-foreground/60">{item.app}</span>
                      <span className="shrink-0 text-caption text-foreground/55">{item.time}</span>
                    </span>
                    <span className="truncate text-body-sm font-semibold">{item.title}</span>
                    <span className="line-clamp-2 text-footnote text-foreground/75">{item.body}</span>
                  </button>
                  {!behind && (
                    <button
                      type="button"
                      aria-label={`Dismiss ${item.title}`}
                      onClick={() => dismiss(item.id)}
                      className="absolute -left-1.5 -top-1.5 flex size-6 items-center justify-center rounded-full bg-white/70 text-fenix-gray-11 opacity-0 shadow-sm ring-1 ring-black/5 outline-none transition-opacity focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 group-hover:opacity-100 dark:bg-fenix-gray-5 dark:text-fenix-gray-12"
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </button>
                  )}
                </GlassSurface>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ol>
      {!expanded && items.length > 1 && <p className="px-1 text-caption text-foreground/60">{items.length - 1} more · select the stack to expand</p>}
    </section>
  );
}

export { GlassNotifications };
