"use client";

import { useState } from "react";
import { Alert, AlertActions, AlertDescription, AlertTitle } from "@/registry/fenix-ui/ui/alert";
import { Button } from "@/registry/fenix-ui/ui/button";

export default function AlertWithActions() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <Button variant="outline" onClick={() => setOpen(true)}>
        Show the alert again
      </Button>
    );
  }

  return (
    <Alert tone="warning" className="max-w-md" onClose={() => setOpen(false)}>
      <AlertTitle>Your trial ends in 3 days</AlertTitle>
      <AlertDescription>Pick a plan to keep your projects and members.</AlertDescription>
      <AlertActions>
        <Button size="sm">Choose a plan</Button>
        <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
          Later
        </Button>
      </AlertActions>
    </Alert>
  );
}
