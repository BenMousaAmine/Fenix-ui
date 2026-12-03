"use client";

import { useState } from "react";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/registry/fenix-ui/ui/dialog";
import { Field, FieldLabel } from "@/registry/fenix-ui/ui/field";
import { Input } from "@/registry/fenix-ui/ui/input";

export default function DialogControlled() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Fall launch");

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-body-sm text-muted-foreground">
        Project: <span className="font-medium text-foreground">{name}</span>
      </p>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" />}>Rename</DialogTrigger>
        <DialogContent>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const value = new FormData(event.currentTarget).get("name");
              if (typeof value === "string" && value.trim()) setName(value.trim());
              setOpen(false);
            }}
          >
            <DialogHeader>
              <DialogTitle>Rename the project</DialogTitle>
              <DialogDescription>Press Enter or Save. The dialog closes once the name is saved.</DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input name="name" defaultValue={name} />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
