"use client";

import { Archive, Copy, Pencil, Share2, Trash2 } from "lucide-react";
import { Button } from "@/registry/fenix-ui/ui/button";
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
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/fenix-ui/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/fenix-ui/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/fenix-ui/ui/dropdown-menu";
import { Field, FieldLabel } from "@/registry/fenix-ui/ui/field";
import { Input } from "@/registry/fenix-ui/ui/input";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/registry/fenix-ui/ui/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/fenix-ui/ui/tooltip";
import { Kbd } from "@/registry/fenix-ui/ui/kbd";

const tools = [
  { label: "Edit", icon: Pencil, shortcut: "E" },
  { label: "Duplicate", icon: Copy, shortcut: "D" },
  { label: "Share", icon: Share2, shortcut: "S" },
  { label: "Archive", icon: Archive, shortcut: "A" },
];

export function UiOverlays() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center gap-3">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Open dialog</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rename the project</DialogTitle>
              <DialogDescription>The new name appears on every page and in shared links.</DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input defaultValue="Fall launch" />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
              <DialogClose render={<Button />}>Save</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive-soft" />}>Delete project</AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete the project?</AlertDialogTitle>
              <AlertDialogDescription>
                You will lose 24 files and the whole history. This cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogClose render={<Button variant="outline" />}>Cancel</AlertDialogClose>
              <AlertDialogClose render={<Button variant="destructive" />}>Delete</AlertDialogClose>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>Bottom drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Send money</DrawerTitle>
              <DrawerDescription>Drag down to close, or tap outside.</DrawerDescription>
            </DrawerHeader>
            <div className="p-5">
              <Field>
                <FieldLabel>Amount</FieldLabel>
                <Input inputMode="decimal" defaultValue="120.00" />
              </Field>
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button size="lg" />}>Continue</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <Drawer swipeDirection="right">
          <DrawerTrigger render={<Button variant="outline" />}>Side drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Filters</DrawerTitle>
              <DrawerDescription>Drag right to close.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Apply</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>Popover</PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>Share the link</PopoverTitle>
              <PopoverDescription>Anyone with the link can view the project.</PopoverDescription>
            </PopoverHeader>
            <Input readOnly value="fenix.app/p/fall-launch" />
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>Menu</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Project</DropdownMenuLabel>
              {tools.map((tool) => (
                <DropdownMenuItem key={tool.label}>
                  <tool.icon />
                  {tool.label}
                  <DropdownMenuShortcut>⌘{tool.shortcut}</DropdownMenuShortcut>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem defaultChecked>Show grid</DropdownMenuCheckboxItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Marketing</DropdownMenuItem>
                <DropdownMenuItem>Product</DropdownMenuItem>
                <DropdownMenuItem>Archive</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2 />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="mt-8 flex items-center gap-1">
        {tools.map((tool) => (
          <Tooltip key={tool.label}>
            <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label={tool.label} />}>
              <tool.icon />
            </TooltipTrigger>
            <TooltipContent>
              {tool.label}
              <Kbd className="border-background/20 bg-background/10 text-background shadow-none">⌘{tool.shortcut}</Kbd>
            </TooltipContent>
          </Tooltip>
        ))}
        <span className="ml-3 text-footnote text-muted-foreground">
          The first tooltip waits, the ones next to it appear right away.
        </span>
      </div>
    </TooltipProvider>
  );
}
