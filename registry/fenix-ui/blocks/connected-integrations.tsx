"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeftRight, Check, Plug, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { integrations as demo, type Integration } from "@/registry/fenix-ui/blocks/saas-demo-data";
import { spring } from "@/registry/fenix-ui/lib/motion";
import { AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/registry/fenix-ui/ui/alert-dialog";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/registry/fenix-ui/ui/dialog";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { toast } from "@/registry/fenix-ui/ui/toast";

function Mark({ item, className }: { item: Integration; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,oklch(0.7_0.15_var(--hue)),oklch(0.5_0.17_calc(var(--hue)_+_30)))] text-body-sm font-bold text-white", className)} style={{ "--hue": item.hue } as CSSProperties}>
      {item.name[0]}
    </span>
  );
}

function ConnectedIntegrations({ integrations = demo, className }: { integrations?: ReadonlyArray<Integration>; className?: string }) {
  const [items, setItems] = useState<Array<Integration>>(() => [...integrations]);
  const [filter, setFilter] = useState<"tutte" | "collegate">("tutte");
  const [connecting, setConnecting] = useState<Integration | null>(null);
  const [authorizing, setAuthorizing] = useState(false);
  const [removing, setRemoving] = useState<Integration | null>(null);
  const visible = filter === "tutte" ? items : items.filter((item) => item.connected);

  const authorize = () => {
    if (!connecting) return;
    setAuthorizing(true);
    window.setTimeout(() => {
      setItems((current) => current.map((item) => (item.id === connecting.id ? { ...item, connected: true, account: "giulia@studio.example" } : item)));
      toast.success(`${connecting.name} collegato`);
      setAuthorizing(false);
      setConnecting(null);
    }, 1200);
  };

  const disconnect = () => {
    if (!removing) return;
    setItems((current) => current.map((item) => (item.id === removing.id ? { ...item, connected: false, account: undefined } : item)));
    toast(`${removing.name} scollegato`);
    setRemoving(null);
  };

  return (
    <section data-slot="connected-integrations" aria-label="Integrazioni" className={cn("flex flex-col gap-4 rounded-3xl border border-border bg-card p-5", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-body font-medium">Integrazioni</h2>
          <p className="text-footnote text-muted-foreground">{items.filter((item) => item.connected).length} collegate su {items.length}</p>
        </div>
        <SegmentedControl value={filter} onValueChange={setFilter} size="sm" aria-label="Mostra">
          <SegmentedControlItem value="tutte">Tutte</SegmentedControlItem>
          <SegmentedControlItem value="collegate">Collegate</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((item) => (
            <motion.li key={item.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={spring.snappy} className="flex flex-col gap-3 rounded-2xl border border-border p-4">
              <div className="flex items-start gap-3">
                <Mark item={item} />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="flex items-center gap-2 text-body-sm font-medium">
                    {item.name}
                    {item.connected && (
                      <Badge variant="success" size="sm" dot>
                        Collegata
                      </Badge>
                    )}
                  </span>
                  <span className="text-footnote text-muted-foreground">{item.description}</span>
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between gap-2">
                <span className="truncate text-caption text-muted-foreground">{item.connected ? `Come ${item.account}` : "Non collegata"}</span>
                {item.connected ? (
                  <Button variant="ghost" size="sm" onClick={() => setRemoving(item)}>
                    Scollega
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" onClick={() => setConnecting(item)}>
                    <Plug />
                    Collega
                  </Button>
                )}
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <Dialog open={connecting !== null} onOpenChange={(open) => !open && !authorizing && setConnecting(null)}>
        {connecting && (
          <DialogContent className="sm:max-w-sm">
            <div className="flex items-center justify-center gap-3 py-2">
              <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-xl bg-primary text-title-sm font-bold text-primary-foreground">
                F
              </span>
              <motion.span animate={authorizing ? { x: [0, 4, -4, 0] } : {}} transition={{ duration: 0.8, repeat: authorizing ? Infinity : 0 }}>
                <ArrowLeftRight className="size-5 text-muted-foreground" aria-hidden="true" />
              </motion.span>
              <Mark item={connecting} className="size-12" />
            </div>
            <DialogTitle className="text-center">Collega {connecting.name}</DialogTitle>
            <DialogDescription className="text-center">Fenix potrà:</DialogDescription>
            <ul className="flex flex-col gap-2 rounded-2xl bg-muted/50 p-3 text-body-sm">
              {connecting.scopes.map((scope) => (
                <li key={scope} className="flex items-center gap-2">
                  <Check className="size-4 text-success-text" aria-hidden="true" />
                  {scope}
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-2 text-caption text-muted-foreground">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Puoi revocare l&apos;accesso in qualsiasi momento.
            </p>
            <Button loading={authorizing} onClick={authorize}>
              Autorizza
            </Button>
          </DialogContent>
        )}
      </Dialog>
      <AlertDialog open={removing !== null} onOpenChange={(open) => !open && setRemoving(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Scollegare {removing?.name}?</AlertDialogTitle>
            <AlertDialogDescription>Le automazioni che la usano smetteranno di funzionare. Potrai ricollegarla quando vuoi.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Annulla</AlertDialogClose>
            <Button variant="destructive" onClick={disconnect}>
              Scollega
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}

export { ConnectedIntegrations };
