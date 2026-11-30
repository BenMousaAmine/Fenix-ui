"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarClock, Globe2, ImagePlus, Lock, Users, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaPlaceholder } from "@/registry/fenix-ui/blocks/media-placeholder";
import { SocialAvatar } from "@/registry/fenix-ui/blocks/social-avatar";
import { users, type Media, type SocialUser } from "@/registry/fenix-ui/blocks/social-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/fenix-ui/ui/select";

const audiences = [
  { value: "everyone", label: "Everyone" },
  { value: "followers", label: "Followers only" },
  { value: "friends", label: "Close friends" },
];

const audienceIcon = { everyone: Globe2, followers: Users, friends: Lock } as const;

type PostComposerProps = {
  user?: SocialUser;
  limit?: number;
  onPublish?: (post: { text: string; media: ReadonlyArray<Media>; audience: string; scheduled: boolean }) => void;
  className?: string;
};

function Ring({ used, limit }: { used: number; limit: number }) {
  const ratio = Math.min(1, used / limit);
  const left = limit - used;
  const circumference = 2 * Math.PI * 9;
  const tone = left < 0 ? "text-danger-text" : left <= 20 ? "text-warning-text" : "text-primary";
  return (
    <span className="flex items-center gap-1.5" aria-live="polite" aria-label={left < 0 ? `${-left} characters over the limit` : `${left} characters left`}>
      <svg viewBox="0 0 24 24" className={cn("size-6 -rotate-90", tone)} aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="var(--border)" strokeWidth="2.5" />
        <motion.circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={circumference} animate={{ strokeDashoffset: circumference * (1 - ratio) }} transition={spring.snappy} />
      </svg>
      {left <= 20 && <span className={cn("text-caption tabular-nums", tone)}>{left}</span>}
    </span>
  );
}

function PostComposer({ user = users[0] as SocialUser, limit = 280, onPublish, className }: PostComposerProps) {
  const id = useId();
  const [text, setText] = useState("");
  const [media, setMedia] = useState<Array<Media>>([]);
  const [audience, setAudience] = useState("everyone");
  const [scheduled, setScheduled] = useState(false);
  const [focused, setFocused] = useState(false);
  const used = Array.from(text).length;
  const valid = (text.trim().length > 0 || media.length > 0) && used <= limit;
  const AudienceIcon = audienceIcon[audience as keyof typeof audienceIcon] ?? Globe2;

  const publish = () => {
    if (!valid) return;
    onPublish?.({ text: text.trim(), media, audience, scheduled });
    setText("");
    setMedia([]);
    setScheduled(false);
  };

  return (
    <div data-slot="post-composer" className={cn("flex gap-3 p-4", className)}>
      <SocialAvatar user={user} />
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <label htmlFor={`${id}-text`} className="sr-only">
          Write a post
        </label>
        <textarea
          id={`${id}-text`}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) publish();
          }}
          rows={focused || text ? 3 : 1}
          placeholder="What's happening?"
          className="w-full resize-none bg-transparent pt-2 text-title-sm outline-none placeholder:text-muted-foreground"
        />
        <AnimatePresence initial={false}>
          {media.length > 0 && (
            <motion.ul initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={spring.smooth} className={cn("grid gap-2 overflow-hidden", media.length > 1 ? "grid-cols-2" : "grid-cols-1")} aria-label="Attached images">
              {media.map((item) => (
                <motion.li key={item.seed} layout className="relative aspect-video overflow-hidden rounded-2xl">
                  <MediaPlaceholder seed={item.seed} label={item.label} />
                  <button type="button" aria-label="Remove image" onClick={() => setMedia((list) => list.filter((entry) => entry.seed !== item.seed))} className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur hover:bg-black/80">
                    <X className="size-4" />
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        {(focused || text || media.length > 0) && (
          <Select items={audiences} value={audience} onValueChange={(value) => setAudience(String(value))}>
            <SelectTrigger size="sm" aria-label="Who can see this" className="w-fit min-w-0 rounded-full border-primary/40 text-primary">
              <AudienceIcon className="size-3.5" aria-hidden="true" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {audiences.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        <div className="flex items-center gap-1 border-t border-border pt-3">
          <button type="button" aria-label="Add an image" disabled={media.length >= 4} onClick={() => setMedia((list) => [...list, { seed: 400 + list.length * 13 + used, label: `Photo ${list.length + 1}` }])} className="flex size-9 items-center justify-center rounded-full text-primary outline-none transition-colors hover:bg-fenix-blue-3 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-40">
            <ImagePlus className="size-[18px]" />
          </button>
          <button type="button" aria-pressed={scheduled} aria-label="Schedule" onClick={() => setScheduled((value) => !value)} className={cn("flex h-9 items-center gap-1.5 rounded-full px-2.5 text-footnote outline-none transition-colors hover:bg-fenix-blue-3 focus-visible:ring-3 focus-visible:ring-ring/50", scheduled ? "bg-fenix-blue-3 text-fenix-blue-11" : "text-primary")}>
            <CalendarClock className="size-[18px]" aria-hidden="true" />
            {scheduled && "Tomorrow, 9:00 AM"}
          </button>
          <span className="ml-auto flex items-center gap-3">
            {used > 0 && <Ring used={used} limit={limit} />}
            <Button size="sm" className="rounded-full" disabled={!valid} onClick={publish}>
              {scheduled ? "Schedule" : "Post"}
            </Button>
          </span>
        </div>
      </div>
    </div>
  );
}

export { PostComposer };
