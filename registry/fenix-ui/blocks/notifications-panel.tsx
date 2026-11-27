"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AtSign, Bell, CheckCheck, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { hueOf, initials, notifications as demoNotifications, type Notification } from "@/registry/fenix-ui/blocks/app-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/registry/fenix-ui/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/fenix-ui/ui/tabs";

type NotificationsPanelProps = {
  items?: ReadonlyArray<Notification>;
  settingsHref?: string;
  className?: string;
};

function NotificationRow({ item, onRead }: { item: Notification; onRead: (id: string) => void }) {
  return (
    <motion.li layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, height: 0 }} transition={spring.snappy}>
      <button type="button" onClick={() => onRead(item.id)} className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left outline-none transition-colors hover:bg-accent focus-visible:bg-accent">
        <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full text-caption font-medium text-white" style={{ background: item.actor === "Sistema" ? "var(--fenix-gray-9)" : `oklch(0.6 0.15 ${hueOf(item.actor)})` }}>
          {item.actor === "Sistema" ? <Bell className="size-3.5" /> : initials(item.actor)}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-body-sm">
            {item.actor !== "Sistema" && <strong className="font-medium">{item.actor} </strong>}
            {item.text}
          </span>
          <span className="flex items-center gap-1.5 text-caption text-muted-foreground">
            {item.mention && <AtSign className="size-3" aria-label="Menzione" />}
            {item.time}
          </span>
        </span>
        {item.unread && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" aria-label="Non letta" />}
      </button>
    </motion.li>
  );
}

function NotificationsPanel({ items = demoNotifications, settingsHref = "#", className }: NotificationsPanelProps) {
  const [list, setList] = useState(() => [...items]);
  const unread = list.filter((item) => item.unread).length;
  const read = (id: string) => setList((current) => current.map((item) => (item.id === id ? { ...item, unread: false } : item)));
  const readAll = () => setList((current) => current.map((item) => ({ ...item, unread: false })));

  const render = (filter: (item: Notification) => boolean, empty: string) => {
    const visible = list.filter(filter);
    return visible.length ? (
      <motion.ul layout className="flex max-h-96 flex-col overflow-y-auto p-1">
        <AnimatePresence initial={false}>
          {visible.map((item) => (
            <NotificationRow key={item.id} item={item} onRead={read} />
          ))}
        </AnimatePresence>
      </motion.ul>
    ) : (
      <p className="px-4 py-10 text-center text-body-sm text-muted-foreground">{empty}</p>
    );
  };

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost" size="icon-sm" aria-label={unread ? `Notifiche, ${unread} da leggere` : "Notifiche"} className={cn("relative", className)} />}>
        <Bell />
        <AnimatePresence>
          {unread > 0 && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={spring.delight} className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground ring-2 ring-background">
              {unread}
            </motion.span>
          )}
        </AnimatePresence>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(24rem,calc(100vw-2rem))] p-0">
        <div className="flex items-center justify-between px-4 pb-2 pt-3">
          <PopoverTitle className="text-body font-medium">Notifiche</PopoverTitle>
          <Button variant="ghost" size="xs" onClick={readAll} disabled={unread === 0}>
            <CheckCheck />
            Segna tutte come lette
          </Button>
        </div>
        <Tabs defaultValue="all">
          <TabsList variant="line" className="w-full justify-start px-3">
            <TabsTrigger value="all">Tutte</TabsTrigger>
            <TabsTrigger value="unread">Da leggere {unread > 0 && `(${unread})`}</TabsTrigger>
            <TabsTrigger value="mentions">Menzioni</TabsTrigger>
          </TabsList>
          <TabsContent value="all">{render(() => true, "Nessuna notifica.")}</TabsContent>
          <TabsContent value="unread">{render((item) => item.unread, "Hai letto tutto.")}</TabsContent>
          <TabsContent value="mentions">{render((item) => item.mention, "Nessuna menzione.")}</TabsContent>
        </Tabs>
        <a href={settingsHref} className="flex items-center gap-2 border-t border-border px-4 py-3 text-footnote text-muted-foreground transition-colors hover:text-foreground">
          <Settings className="size-3.5" />
          Impostazioni delle notifiche
        </a>
      </PopoverContent>
    </Popover>
  );
}

export { NotificationsPanel };
