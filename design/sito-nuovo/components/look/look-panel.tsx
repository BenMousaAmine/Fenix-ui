"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useLook } from "@/components/look/look-provider";
import { LookControls } from "@/components/look/look-controls";
import { Button, buttonVariants } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";

function LookPanel({ onClose }: { onClose: () => void }) {
  return (
    <aside id="look-panel" aria-label="Make it yours" className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] flex-col gap-4 overflow-y-auto border-l border-border bg-card p-4 text-card-foreground xl:flex">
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

function LookDrawer() {
  const { stopTour } = useLook();
  return (
    <Drawer onOpenChange={(open) => open && stopTour()}>
      <DrawerTrigger className={buttonVariants({ variant: "outline", className: "xl:hidden" })}>
        <LookSwatch />
        Look
      </DrawerTrigger>
      <DrawerContent>
        <div className="max-h-[80dvh] overflow-y-auto px-5 pb-6 pt-2">
          <DrawerTitle className="text-title-sm">Make it yours</DrawerTitle>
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
      <LookDrawer />
    </>
  );
}

export { LookButton, LookPanel };
