"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { SocialAvatar, UserName } from "@/registry/fenix-ui/blocks/social-avatar";
import { comments as demo, compact, findUser, users, type Comment, type SocialUser } from "@/registry/fenix-ui/blocks/social-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";

type Node = Omit<Comment, "replies"> & { replies: Array<Node> };

const toNode = (comment: Comment): Node => ({ ...comment, replies: (comment.replies ?? []).map(toNode) });

let counter = 0;

function Composer({ me, placeholder, onSend, onCancel, autoFocus = false }: { me: SocialUser; placeholder: string; onSend: (text: string) => void; onCancel?: () => void; autoFocus?: boolean }) {
  const id = useId();
  const [text, setText] = useState("");
  const send = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
  };
  return (
    <div className="flex items-start gap-2.5">
      <SocialAvatar user={me} size="sm" />
      <div className="flex flex-1 flex-col gap-2">
        <label htmlFor={id} className="sr-only">
          {placeholder}
        </label>
        <textarea
          id={id}
          value={text}
          autoFocus={autoFocus}
          rows={1}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              send();
            }
            if (event.key === "Escape") onCancel?.();
          }}
          placeholder={placeholder}
          className="min-h-9 w-full resize-none rounded-2xl border border-border bg-background px-3.5 py-2 text-body-sm pointer-coarse:text-body/5 outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
        />
        {(text || onCancel) && (
          <div className="flex justify-end gap-2">
            {onCancel && (
              <Button size="xs" variant="ghost" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button size="xs" disabled={!text.trim()} onClick={send}>
              Reply
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function CommentItem({ node, depth, me, onReply }: { node: Node; depth: number; me: SocialUser; onReply: (parentId: string, text: string) => void }) {
  const author = findUser(node.authorId);
  const [liked, setLiked] = useState(false);
  const [replying, setReplying] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  return (
    <li className="flex flex-col gap-3">
      <div className="flex gap-2.5">
        <SocialAvatar user={author} size={depth ? "sm" : "md"} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="w-fit max-w-full rounded-2xl bg-muted px-3.5 py-2">
            <p className="flex items-center gap-1.5 text-footnote">
              <UserName user={author} />
              {author.id === "u1" && <span className="rounded bg-fenix-blue-3 px-1 text-[10px] font-semibold text-fenix-blue-11">Author</span>}
            </p>
            <p className="text-body-sm">{node.text}</p>
          </div>
          <div className="flex items-center gap-3 px-2 text-caption text-muted-foreground">
            <span>{node.time}</span>
            <button type="button" aria-pressed={liked} onClick={() => setLiked((value) => !value)} className={cn("flex items-center gap-1 font-medium hover:text-foreground", liked && "text-[oklch(0.62_0.22_15)]")}>
              <Heart className={cn("size-3", liked && "fill-current")} aria-hidden="true" />
              {liked ? "Liked" : "Like"}
              <span className="tabular-nums">{compact(node.likes + (liked ? 1 : 0))}</span>
            </button>
            {depth < 1 && (
              <button type="button" onClick={() => setReplying(true)} className="font-medium hover:text-foreground">
                Reply
              </button>
            )}
          </div>
        </div>
      </div>
      {(node.replies.length > 0 || replying) && (
        <div className="ml-5 flex flex-col gap-3 border-l-2 border-border pl-5">
          {node.replies.length > 0 && (
            <button type="button" aria-expanded={!collapsed} onClick={() => setCollapsed((value) => !value)} className="flex w-fit items-center gap-1 text-caption font-medium text-muted-foreground hover:text-foreground">
              <ChevronDown className={cn("size-3.5 transition-transform", collapsed && "-rotate-90")} aria-hidden="true" />
              {collapsed ? `Show ${node.replies.length} ${node.replies.length === 1 ? "reply" : "replies"}` : "Hide replies"}
            </button>
          )}
          <AnimatePresence initial={false}>
            {!collapsed && node.replies.length > 0 && (
              <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring.smooth} className="flex flex-col gap-3 overflow-hidden">
                {node.replies.map((reply) => (
                  <CommentItem key={reply.id} node={reply} depth={depth + 1} me={me} onReply={onReply} />
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
          {replying && (
            <Composer
              me={me}
              autoFocus
              placeholder={`Reply to ${author.name.split(" ")[0]}`}
              onCancel={() => setReplying(false)}
              onSend={(text) => {
                onReply(node.id, text);
                setReplying(false);
                setCollapsed(false);
              }}
            />
          )}
        </div>
      )}
    </li>
  );
}

function CommentsThread({ comments = demo, me = users[0] as SocialUser, className }: { comments?: ReadonlyArray<Comment>; me?: SocialUser; className?: string }) {
  const [tree, setTree] = useState<Array<Node>>(() => comments.map(toNode));
  const [sort, setSort] = useState<"top" | "newest">("top");
  const count = tree.reduce((sum, node) => sum + 1 + node.replies.length, 0);
  const ordered = sort === "top" ? [...tree].sort((a, b) => b.likes - a.likes) : [...tree].reverse();

  const add = (text: string) => setTree((current) => [...current, { id: `new-${(counter += 1)}`, authorId: me.id, time: "now", text, likes: 0, replies: [] }]);
  const reply = (parentId: string, text: string) => {
    const insert = (nodes: Array<Node>): Array<Node> => nodes.map((node) => (node.id === parentId ? { ...node, replies: [...node.replies, { id: `new-${(counter += 1)}`, authorId: me.id, time: "now", text, likes: 0, replies: [] }] } : { ...node, replies: insert(node.replies) }));
    setTree((current) => insert(current));
  };

  return (
    <section data-slot="comments-thread" aria-label="Comments" className={cn("flex flex-col gap-5 rounded-3xl border border-border bg-card p-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-body font-medium">
          {count} {count === 1 ? "comment" : "comments"}
        </h2>
        <SegmentedControl value={sort} onValueChange={setSort} size="sm" aria-label="Sort comments">
          <SegmentedControlItem value="top">Top</SegmentedControlItem>
          <SegmentedControlItem value="newest">Newest</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <Composer me={me} placeholder="Write a comment" onSend={add} />
      <ul className="flex flex-col gap-5">
        {ordered.map((node) => (
          <CommentItem key={node.id} node={node} depth={0} me={me} onReply={reply} />
        ))}
      </ul>
    </section>
  );
}

export { CommentsThread };
