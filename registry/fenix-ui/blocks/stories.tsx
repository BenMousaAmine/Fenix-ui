"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Heart, Pause, Play, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaPlaceholder } from "@/registry/fenix-ui/blocks/media-placeholder";
import { SocialAvatar } from "@/registry/fenix-ui/blocks/social-avatar";
import { findUser, stories as demo, users, type SocialUser, type Story } from "@/registry/fenix-ui/blocks/social-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/registry/fenix-ui/ui/dialog";

type StoriesProps = {
  stories?: ReadonlyArray<Story>;
  me?: SocialUser;
  duration?: number;
  onCreate?: () => void;
  className?: string;
};

function Stories({ stories = demo, me = users[0] as SocialUser, duration = 5, onCreate, className }: StoriesProps) {
  const reduce = useReducedMotion();
  const [seen, setSeen] = useState<ReadonlySet<string>>(() => new Set(stories.filter((story) => story.seen).map((story) => story.userId)));
  const [open, setOpen] = useState<number | null>(null);
  const [item, setItem] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [liked, setLiked] = useState(false);
  const [reply, setReply] = useState("");
  const pressed = useRef(0);
  const story = open === null ? undefined : stories[open];

  const go = (direction: 1 | -1) => {
    if (open === null || !story) return;
    setProgress(0);
    setLiked(false);
    if (direction === 1) {
      if (item + 1 < story.items.length) return setItem(item + 1);
      if (open + 1 < stories.length) {
        setOpen(open + 1);
        setItem(0);
        return;
      }
      setOpen(null);
      return;
    }
    if (item > 0) return setItem(item - 1);
    if (open > 0) {
      const previous = stories[open - 1];
      setOpen(open - 1);
      setItem(Math.max(0, (previous?.items.length ?? 1) - 1));
    }
  };

  useEffect(() => {
    if (!story) return;
    setSeen((current) => (current.has(story.userId) ? current : new Set([...current, story.userId])));
  }, [story]);

  useEffect(() => {
    if (open === null || paused || reply) return;
    const timer = window.setInterval(() => setProgress((value) => value + 0.05 / duration), 50);
    return () => window.clearInterval(timer);
  }, [open, paused, reply, duration]);

  useEffect(() => {
    if (progress >= 1) go(1);
  });

  const onPointerDown = () => {
    pressed.current = performance.now();
    setPaused(true);
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    setPaused(false);
    if (performance.now() - pressed.current > 250) return;
    const rect = event.currentTarget.getBoundingClientRect();
    go(event.clientX - rect.left < rect.width / 3 ? -1 : 1);
  };

  const ordered = [...stories.map((entry, index) => ({ entry, index }))].sort((a, b) => Number(seen.has(a.entry.userId)) - Number(seen.has(b.entry.userId)));

  return (
    <section data-slot="stories" aria-label="Stories" className={cn("flex flex-col gap-3", className)}>
      <ul className="flex gap-4 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        {onCreate && (
          <li>
            <button type="button" onClick={onCreate} className="flex w-16 flex-col items-center gap-1.5 text-caption outline-none focus-visible:underline">
              <span className="relative">
                <SocialAvatar user={me} size="lg" ring="seen" className="bg-transparent" />
                <span aria-hidden="true" className="absolute -bottom-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-primary text-[13px] font-bold leading-none text-primary-foreground ring-2 ring-background">
                  +
                </span>
              </span>
              <span className="w-full truncate text-center">Your story</span>
            </button>
          </li>
        )}
        {ordered.map(({ entry, index }) => {
          const user = findUser(entry.userId);
          const unseen = !seen.has(entry.userId);
          return (
            <motion.li key={entry.userId} layout transition={spring.smooth}>
              <button type="button" onClick={() => { setOpen(index); setItem(0); setProgress(0); }} aria-label={`${user.name}'s story${unseen ? ", not viewed yet" : ""}`} className="flex w-16 flex-col items-center gap-1.5 text-caption outline-none focus-visible:[&>span:first-child]:ring-3 focus-visible:[&>span:first-child]:ring-ring/60">
                <SocialAvatar user={user} size="lg" ring={unseen ? "unseen" : "seen"} />
                <span className={cn("w-full truncate text-center", !unseen && "text-muted-foreground")}>{user.name.split(" ")[0]}</span>
              </button>
            </motion.li>
          );
        })}
      </ul>
      <Dialog open={open !== null} onOpenChange={(next) => { if (!next) { setOpen(null); setReply(""); } }}>
        {story && (
          <DialogContent
            showCloseButton={false}
            data-material="solid"
            className="h-[min(44rem,92vh)] w-[min(25rem,100vw)] max-w-none overflow-hidden rounded-3xl bg-black p-0 text-white"
            onKeyDown={(event) => {
              if (event.target instanceof HTMLInputElement) return;
              if (event.key === "ArrowRight") go(1);
              if (event.key === "ArrowLeft") go(-1);
              if (event.key === " ") {
                event.preventDefault();
                setPaused((value) => !value);
              }
            }}
          >
            <div className="relative size-full select-none" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerLeave={() => setPaused(false)}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={`${open}-${item}`} className="absolute inset-0" initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={spring.smooth}>
                  <MediaPlaceholder seed={story.items[item]?.seed ?? 1} label={story.items[item]?.caption} />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-black/60 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-black/70 to-transparent" />
              <div className="absolute inset-x-3 top-3 flex gap-1" aria-hidden="true">
                {story.items.map((entry, index) => (
                  <span key={entry.seed} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/35">
                    <span className="block h-full rounded-full bg-white" style={{ width: `${index < item ? 100 : index === item ? Math.min(100, progress * 100) : 0}%` }} />
                  </span>
                ))}
              </div>
              <div className="absolute inset-x-3 top-6 flex items-center gap-2" onPointerDown={(event) => event.stopPropagation()} onPointerUp={(event) => event.stopPropagation()}>
                <SocialAvatar user={findUser(story.userId)} size="sm" />
                <DialogTitle className="text-body-sm font-semibold">{findUser(story.userId).name}</DialogTitle>
                <DialogDescription className="text-caption text-white/70">2 h</DialogDescription>
                <button type="button" aria-label={paused ? "Resume" : "Pause"} onClick={() => setPaused((value) => !value)} className="ml-auto flex size-8 items-center justify-center rounded-full hover:bg-white/15">
                  {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
                <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="flex size-8 items-center justify-center rounded-full hover:bg-white/15">
                  <X className="size-5" />
                </button>
              </div>
              <p className="absolute inset-x-5 bottom-20 text-title-sm drop-shadow" aria-live="polite">
                {story.items[item]?.caption}
              </p>
              <form
                className="absolute inset-x-3 bottom-4 flex items-center gap-2"
                onPointerDown={(event) => event.stopPropagation()}
                onPointerUp={(event) => event.stopPropagation()}
                onSubmit={(event) => {
                  event.preventDefault();
                  setReply("");
                }}
              >
                <input value={reply} onChange={(event) => setReply(event.target.value)} aria-label="Reply to story" placeholder="Reply…" className="h-11 flex-1 rounded-full border border-white/40 bg-transparent px-4 text-body-sm pointer-coarse:text-body text-white outline-none placeholder:text-white/70 focus-visible:border-white" />
                <button type="button" aria-pressed={liked} aria-label="Like" onClick={() => setLiked((value) => !value)} className="flex size-11 items-center justify-center rounded-full hover:bg-white/15">
                  <motion.span animate={liked && !reduce ? { scale: [1, 1.4, 1] } : { scale: 1 }}>
                    <Heart className={cn("size-6", liked && "fill-[oklch(0.65_0.24_15)] text-[oklch(0.65_0.24_15)]")} />
                  </motion.span>
                </button>
                {reply && (
                  <button type="submit" aria-label="Send" className="flex size-11 items-center justify-center rounded-full hover:bg-white/15">
                    <Send className="size-5" />
                  </button>
                )}
              </form>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}

export { Stories };
