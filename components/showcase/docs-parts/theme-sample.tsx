"use client";

import { useLookPanel } from "@/components/showcase/look/look-panel";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Progress } from "@/registry/fenix-ui/ui/progress";
import { Switch } from "@/registry/fenix-ui/ui/switch";

function OpenPanel() {
  const { open, setOpen } = useLookPanel(false);
  return (
    <>
      {!open && (
        <Button variant="outline" className="w-fit max-xl:hidden" onClick={() => setOpen(true)}>
          Open the look panel
        </Button>
      )}
      <p className="text-body-sm text-muted-foreground xl:hidden">Open Look at the top of the page.</p>
    </>
  );
}

export function ThemeSample() {
  return (
    <>
      <div className="grid gap-5 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2">
        <div className="flex flex-col items-start gap-3">
          <p className="text-title">Friday, 7 tables left</p>
          <p className="text-body-sm text-muted-foreground">The kitchen closes at 22:30.</p>
          <div className="flex flex-wrap gap-2">
            <Button>Book a table</Button>
            <Button variant="outline">See the menu</Button>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <Input defaultValue="4 people" aria-label="Guests" />
          <Progress value={68} aria-label="Tables taken" />
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-body-sm">
              <Switch defaultChecked aria-label="Outside" />
              Outside
            </span>
            <Badge>Open now</Badge>
          </div>
        </div>
      </div>
      <OpenPanel />
    </>
  );
}
