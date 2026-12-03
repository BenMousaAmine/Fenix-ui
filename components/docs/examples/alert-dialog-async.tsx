"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/fenix-ui/ui/alert-dialog";
import { Button } from "@/registry/fenix-ui/ui/button";

export default function AlertDialogAsync() {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const remove = () => {
    setDeleting(true);
    window.setTimeout(() => {
      setDeleting(false);
      setOpen(false);
      setDeleted(true);
    }, 1200);
  };

  if (deleted) {
    return (
      <p className="flex items-center gap-2 text-body-sm text-muted-foreground">
        Project deleted.
        <Button variant="link" size="sm" onClick={() => setDeleted(false)}>
          Undo
        </Button>
      </p>
    );
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (!deleting) setOpen(next);
      }}
    >
      <AlertDialogTrigger render={<Button variant="destructive-soft" />}>Delete project</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete the project?</AlertDialogTitle>
          <AlertDialogDescription>The dialog stays open until the files are gone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="outline" disabled={deleting} />}>Cancel</AlertDialogClose>
          <Button variant="destructive" loading={deleting} onClick={remove}>
            Delete
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
