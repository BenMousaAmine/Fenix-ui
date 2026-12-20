"use client";

import { Fragment, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BarChart2, Bookmark, Heart, MessageCircle, MoreHorizontal, Repeat2, Share } from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaPlaceholder } from "@/registry/fenix-ui/blocks/media-placeholder";
import { SocialAvatar, UserName } from "@/registry/fenix-ui/blocks/social-avatar";
import { compact, findUser, type Post } from "@/registry/fenix-ui/blocks/social-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { toast } from "@/registry/fenix-ui/ui/toast";

function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/([#@][\p{L}\p{N}_]+)/u).map((part, index) =>
        /^[#@]/.test(part) ? (
          <a key={index} href="#" onClick={(event) => event.preventDefault()} className="text-primary hover:underline">
            {part}
          </a>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function Count({ value }: { value: number }) {
  return (
    <span className="relative inline-flex overflow-hidden tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={value} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={spring.snappy}>
          {compact(value)}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function LikeButton({ liked, count, onToggle }: { liked: boolean; count: number; onToggle: () => void }) {
  const reduce = useReducedMotion();
  return (
    <button type="button" aria-pressed={liked} aria-label={liked ? "Unlike" : "Like"} onClick={onToggle} className={cn("group/like flex items-center gap-1.5 rounded-full py-1 pr-2 text-footnote outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", liked ? "text-[oklch(0.62_0.22_15)]" : "text-muted-foreground hover:text-[oklch(0.62_0.22_15)]")}>
      <span className="relative flex size-8 items-center justify-center rounded-full transition-colors group-hover/like:bg-[oklch(0.62_0.22_15/0.1)]">
        <motion.span animate={liked && !reduce ? { scale: [1, 1.35, 0.9, 1] } : { scale: 1 }} transition={{ duration: 0.45 }}>
          <Heart className={cn("size-[18px]", liked && "fill-current")} />
        </motion.span>
        <AnimatePresence>
          {liked && !reduce && (
            <motion.span key="burst" className="pointer-events-none absolute inset-0" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.6 }}>
              {Array.from({ length: 6 }, (_, index) => {
                const angle = (index / 6) * Math.PI * 2;
                return <motion.span key={index} className="absolute left-1/2 top-1/2 size-1.5 rounded-full bg-current" initial={{ x: "-50%", y: "-50%", scale: 1 }} animate={{ x: `calc(-50% + ${Math.round(Math.cos(angle) * 16)}px)`, y: `calc(-50% + ${Math.round(Math.sin(angle) * 16)}px)`, scale: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} />;
              })}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <Count value={count} />
    </button>
  );
}

function MediaGrid({ post, onDoubleTap }: { post: Post; onDoubleTap: () => void }) {
  const media = post.media ?? [];
  const [heart, setHeart] = useState(0);
  const last = useRef(0);
  if (media.length === 0) return null;
  const layout = media.length === 1 ? "grid-cols-1" : media.length === 2 ? "grid-cols-2" : "grid-cols-2 grid-rows-2";
  const tap = () => {
    const now = performance.now();
    if (now - last.current < 300) {
      onDoubleTap();
      setHeart((value) => value + 1);
    }
    last.current = now;
  };
  return (
    <div className={cn("relative grid gap-0.5 overflow-hidden rounded-2xl border border-border", layout, media.length === 1 ? (media[0]?.ratio === "portrait" ? "aspect-[4/5] max-w-sm" : "aspect-video") : "aspect-video")} onClick={tap}>
      {media.map((item, index) => (
        <div key={item.seed} className={cn("relative min-h-0 overflow-hidden", media.length === 3 && index === 0 && "row-span-2")}>
          <MediaPlaceholder seed={item.seed} label={item.label} />
        </div>
      ))}
      <AnimatePresence>
        {heart > 0 && (
          <motion.span key={heart} aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1.1, 1, 1.2] }} transition={{ duration: 0.8, times: [0, 0.25, 0.7, 1] }} onAnimationComplete={() => setHeart(0)}>
            <Heart className="size-24 fill-white text-white drop-shadow-xl" />
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

type PostAction = "mute" | "hide" | "report";

type FeedPostProps = {
  post: Post;
  onComment?: (post: Post) => void;
  onAction?: (action: PostAction, post: Post) => void;
  className?: string;
};

function FeedPost({ post, onComment, onAction, className }: FeedPostProps) {
  const author = findUser(post.authorId);
  const [liked, setLiked] = useState(Boolean(post.liked));
  const [reposted, setReposted] = useState(Boolean(post.reposted));
  const [saved, setSaved] = useState(Boolean(post.saved));
  const likes = post.likes + (liked && !post.liked ? 1 : 0) - (!liked && post.liked ? 1 : 0);
  const reposts = post.reposts + (reposted ? 1 : 0);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(`https://fenix.example/${author.handle}/post/${post.id}`);
      toast.success("Link copied");
    } catch {
      toast.error("Couldn't copy");
    }
  };

  return (
    <article data-slot="feed-post" aria-label={`Post by ${author.name}`} className={cn("flex gap-3 px-4 py-4", className)}>
      <SocialAvatar user={author} />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <header className="flex items-center gap-1.5 text-body-sm">
          <UserName user={author} />
          <span className="truncate text-muted-foreground">@{author.handle}</span>
          <span className="text-muted-foreground" aria-hidden="true">
            ·
          </span>
          <time className="shrink-0 text-muted-foreground">{post.time}</time>
          {onAction && (
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="More actions" className="ml-auto flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
                <MoreHorizontal className="size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onAction("mute", post)}>Mute @{author.handle}</DropdownMenuItem>
                <DropdownMenuItem onClick={() => onAction("hide", post)}>Not interested</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onClick={() => onAction("report", post)}>
                  Report post
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </header>
        <p className="whitespace-pre-wrap text-body">
          <RichText text={post.text} />
        </p>
        <MediaGrid post={post} onDoubleTap={() => setLiked(true)} />
        <div className="-ml-2 flex items-center justify-between text-footnote text-muted-foreground sm:max-w-md">
          <button type="button" aria-label="Comment" onClick={() => onComment?.(post)} className="group/comment flex items-center gap-1.5 rounded-full py-1 pr-2 outline-none transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50">
            <span className="flex size-8 items-center justify-center rounded-full group-hover/comment:bg-fenix-blue-3">
              <MessageCircle className="size-[18px]" />
            </span>
            <span className="tabular-nums">{compact(post.comments)}</span>
          </button>
          <button type="button" aria-pressed={reposted} aria-label={reposted ? "Undo repost" : "Repost"} onClick={() => setReposted((value) => !value)} className={cn("group/repost flex items-center gap-1.5 rounded-full py-1 pr-2 outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", reposted ? "text-success-text" : "hover:text-success-text")}>
            <span className="flex size-8 items-center justify-center rounded-full group-hover/repost:bg-success-soft">
              <motion.span animate={{ rotate: reposted ? 180 : 0 }} transition={spring.release}>
                <Repeat2 className="size-[18px]" />
              </motion.span>
            </span>
            <Count value={reposts} />
          </button>
          <LikeButton liked={liked} count={likes} onToggle={() => setLiked((value) => !value)} />
          <span className="hidden items-center gap-1.5 sm:flex" aria-label={`${compact(post.views)} views`}>
            <BarChart2 className="size-[18px]" aria-hidden="true" />
            <span className="tabular-nums">{compact(post.views)}</span>
          </span>
          <div className="flex items-center">
            <button type="button" aria-pressed={saved} aria-label={saved ? "Remove from saved" : "Save"} onClick={() => setSaved((value) => !value)} className={cn("flex size-8 items-center justify-center rounded-full outline-none transition-colors hover:bg-fenix-blue-3 hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50", saved && "text-primary")}>
              <Bookmark className={cn("size-[18px]", saved && "fill-current")} />
            </button>
            <button type="button" aria-label="Share" onClick={() => void share()} className="flex size-8 items-center justify-center rounded-full outline-none transition-colors hover:bg-fenix-blue-3 hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50">
              <Share className="size-[18px]" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export { FeedPost, LikeButton };
export type { FeedPostProps };
