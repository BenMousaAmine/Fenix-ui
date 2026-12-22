"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLook } from "@/components/showcase/look/look-provider";
import { Button, buttonVariants } from "@/registry/fenix-ui/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "@/registry/fenix-ui/ui/drawer";

const LookControls = dynamic(() => import("@/components/showcase/look/look-controls").then((module) => module.LookControls));

type PanelState = { home: boolean; elsewhere: boolean; setHome: (open: boolean) => void; setElsewhere: (open: boolean) => void };

const PanelContext = createContext<PanelState | null>(null);

function LookPanelProvider({ children }: { children: ReactNode }) {
  const [home, setHome] = useState(true);
  const [elsewhere, setElsewhere] = useState(false);
  const state = useMemo(() => ({ home, elsewhere, setHome, setElsewhere }), [home, elsewhere]);
  return <PanelContext.Provider value={state}>{children}</PanelContext.Provider>;
}

function useLookPanel(onHome: boolean) {
  const state = useContext(PanelContext);
  if (!state) throw new Error("useLookPanel must be used inside LookPanelProvider.");
  return onHome ? { open: state.home, setOpen: state.setHome } : { open: state.elsewhere, setOpen: state.setElsewhere };
}

function LookPanel({ className, onClose }: { className?: string; onClose: () => void }) {
  return (
    <aside id="look-panel" data-look-panel aria-label="Make it yours" className={cn("fixed bottom-0 right-0 top-[calc(3.5rem+env(safe-area-inset-top))] z-[calc(var(--fenix-z-sticky)-1)] hidden w-[calc(18rem+env(safe-area-inset-right))] flex-col gap-3.5 overflow-y-auto border-l border-border bg-card p-4 pb-[max(1rem,env(safe-area-inset-bottom))] pr-[calc(1rem+env(safe-area-inset-right))] text-card-foreground xl:flex", className)}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-body font-semibold">Make it yours</h2>
          <p className="text-footnote text-muted-foreground">The whole site changes with you.</p>
        </div>
        <Button variant="ghost" size="icon-sm" aria-label="Close the look panel" onClick={onClose}>
          <X aria-hidden="true" />
        </Button>
      </div>
      <LookControls />
    </aside>
  );
}

function LookSwatch() {
  return <span aria-hidden="true" className="size-3.5 rounded-full bg-primary ring-1 ring-foreground/25" />;
}

function LookDrawer({ className }: { className?: string }) {
  const { stopTour } = useLook();
  return (
    <Drawer onOpenChange={(open) => open && stopTour()}>
      <DrawerTrigger className={cn(buttonVariants({ variant: "outline" }), className)}>
        <LookSwatch />
        Look
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto max-h-[80dvh] w-full max-w-md overflow-y-auto px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2">
          <DrawerTitle>Make it yours</DrawerTitle>
          <DrawerDescription className="mb-4">The whole site changes with you.</DrawerDescription>
          <LookControls />
        </div>
      </DrawerContent>
    </Drawer>
  );
}

function LookButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <>
      <Button variant="outline" aria-expanded={open} aria-controls="look-panel" onClick={onToggle} className="max-xl:hidden">
        {open ? <SlidersHorizontal aria-hidden="true" /> : <LookSwatch />}
        Look
      </Button>
      <LookDrawer className="xl:hidden" />
    </>
  );
}

export { LookButton, LookDrawer, LookPanel, LookPanelProvider, useLookPanel };
