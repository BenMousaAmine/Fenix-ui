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
  { label: "Modifica", icon: Pencil, shortcut: "E" },
  { label: "Duplica", icon: Copy, shortcut: "D" },
  { label: "Condividi", icon: Share2, shortcut: "S" },
  { label: "Archivia", icon: Archive, shortcut: "A" },
];

export function UiOverlays() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center gap-3">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Apri dialog</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rinomina il progetto</DialogTitle>
              <DialogDescription>Il nuovo nome compare in tutte le pagine e nei link condivisi.</DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel>Nome</FieldLabel>
              <Input defaultValue="Lancio autunno" />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Annulla</DialogClose>
              <DialogClose render={<Button />}>Salva</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive-soft" />}>Elimina progetto</AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Eliminare il progetto?</AlertDialogTitle>
              <AlertDialogDescription>
                Perderai 24 file e tutta la cronologia. Non si può annullare.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogClose render={<Button variant="outline" />}>Annulla</AlertDialogClose>
              <AlertDialogClose render={<Button variant="destructive" />}>Elimina</AlertDialogClose>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>Drawer dal basso</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Invia denaro</DrawerTitle>
              <DrawerDescription>Trascina verso il basso per chiudere, oppure tocca fuori.</DrawerDescription>
            </DrawerHeader>
            <div className="p-5">
              <Field>
                <FieldLabel>Importo</FieldLabel>
                <Input inputMode="decimal" defaultValue="120,00" />
              </Field>
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button size="lg" />}>Continua</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <Drawer swipeDirection="right">
          <DrawerTrigger render={<Button variant="outline" />}>Drawer laterale</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Filtri</DrawerTitle>
              <DrawerDescription>Trascina verso destra per chiudere.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Applica</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>Popover</PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>Condividi il link</PopoverTitle>
              <PopoverDescription>Chi ha il link può vedere il progetto.</PopoverDescription>
            </PopoverHeader>
            <Input readOnly value="fenix.app/p/lancio-autunno" />
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>Menu</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Progetto</DropdownMenuLabel>
              {tools.map((tool) => (
                <DropdownMenuItem key={tool.label}>
                  <tool.icon />
                  {tool.label}
                  <DropdownMenuShortcut>⌘{tool.shortcut}</DropdownMenuShortcut>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem defaultChecked>Mostra la griglia</DropdownMenuCheckboxItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Sposta in</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Marketing</DropdownMenuItem>
                <DropdownMenuItem>Prodotto</DropdownMenuItem>
                <DropdownMenuItem>Archivio</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2 />
              Elimina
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
          Il primo tooltip aspetta, quelli vicini compaiono subito.
        </span>
      </div>
    </TooltipProvider>
  );
}
