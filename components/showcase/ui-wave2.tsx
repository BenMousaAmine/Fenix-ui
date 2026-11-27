"use client";

import { useMemo, useState } from "react";
import { it } from "react-day-picker/locale";
import { Bold, ChevronsUpDown, Copy, FileText, Inbox, Italic, Link2, Pencil, Share2, Trash2, Underline, Upload } from "lucide-react";
import { generateTransactions } from "@/components/showcase/demo-data";
import { Scene } from "@/components/showcase/scene";
import { TransactionsTable } from "@/components/showcase/transactions-table";
import { Avatar, AvatarFallback } from "@/registry/fenix-ui/ui/avatar";
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/registry/fenix-ui/ui/breadcrumb";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Calendar } from "@/registry/fenix-ui/ui/calendar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/fenix-ui/ui/collapsible";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/registry/fenix-ui/ui/combobox";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/registry/fenix-ui/ui/context-menu";
import { DatePicker, DateRangePicker, type DateRange } from "@/registry/fenix-ui/ui/date-picker";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/registry/fenix-ui/ui/empty";
import { Field, FieldLabel } from "@/registry/fenix-ui/ui/field";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/fenix-ui/ui/hover-card";
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from "@/registry/fenix-ui/ui/menubar";
import { Meter } from "@/registry/fenix-ui/ui/meter";
import { Navbar, NavbarActions, NavbarBrand, NavbarContent, NavbarLink, NavbarLinks, NavbarMobileMenu } from "@/registry/fenix-ui/ui/navbar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/fenix-ui/ui/navigation-menu";
import { NumberInput } from "@/registry/fenix-ui/ui/number-input";
import { OtpInput } from "@/registry/fenix-ui/ui/otp-input";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/registry/fenix-ui/ui/pagination";
import { ScrollArea } from "@/registry/fenix-ui/ui/scroll-area";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@/registry/fenix-ui/ui/toolbar";

const cities = ["Milano", "Roma", "Torino", "Napoli", "Bologna", "Firenze", "Venezia", "Genova", "Palermo", "Bari", "Verona", "Trieste"];

function Label({ children }: { children: string }) {
  return <span className="font-mono text-caption text-muted-foreground">{children}</span>;
}

export function UiSelection() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 10, 26));
  const [range, setRange] = useState<DateRange | undefined>({ from: new Date(2026, 10, 10), to: new Date(2026, 10, 20) });
  const [inline, setInline] = useState<Date | undefined>(new Date(2026, 10, 26));
  const anchor = useComboboxAnchor();

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <Field>
          <FieldLabel>Città · combobox</FieldLabel>
          <Combobox items={cities}>
            <ComboboxInput placeholder="Cerca una città" showClear />
            <ComboboxContent>
              <ComboboxEmpty>Nessuna città trovata.</ComboboxEmpty>
              <ComboboxList>
                {(city: string) => (
                  <ComboboxItem key={city} value={city}>
                    {city}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>
        <Field>
          <FieldLabel>Sedi · scelta multipla</FieldLabel>
          <Combobox items={cities} multiple defaultValue={["Milano", "Roma"]}>
            <ComboboxChips ref={anchor}>
              <ComboboxValue>
                {(selected: string[]) =>
                  selected.map((city) => (
                    <ComboboxChip key={city} aria-label={city}>
                      {city}
                    </ComboboxChip>
                  ))
                }
              </ComboboxValue>
              <ComboboxChipsInput placeholder="Aggiungi" />
            </ComboboxChips>
            <ComboboxContent anchor={anchor}>
              <ComboboxEmpty>Nessuna città trovata.</ComboboxEmpty>
              <ComboboxList>
                {(city: string) => (
                  <ComboboxItem key={city} value={city}>
                    {city}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>
        <Field>
          <FieldLabel>Data di consegna</FieldLabel>
          <DatePicker value={date} onValueChange={setDate} locale={it} />
        </Field>
        <Field>
          <FieldLabel>Periodo del report</FieldLabel>
          <DateRangePicker value={range} onValueChange={setRange} locale={it} />
        </Field>
        <div className="flex flex-wrap gap-8">
          <Field className="w-auto">
            <FieldLabel>Posti</FieldLabel>
            <NumberInput defaultValue={5} min={1} max={50} />
          </Field>
          <div className="flex flex-col gap-1.5">
            <span className="text-body-sm font-medium">Codice di verifica</span>
            <OtpInput aria-label="Codice di verifica a 6 cifre" />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <Label>calendar · inline, in italiano</Label>
        <div className="w-fit rounded-2xl border border-border bg-card shadow-xs">
          <Calendar mode="single" selected={inline} onSelect={setInline} locale={it} />
        </div>
      </div>
    </div>
  );
}

export function UiNavigation() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <Label>navbar · vetro, si nasconde scendendo, menu mobile</Label>
        <Scene className="p-0">
          <Navbar alwaysMaterial hideOnScroll={false} className="relative">
            <NavbarContent>
              <NavbarBrand href="#">
                Fenix <span className="text-primary">UI</span>
              </NavbarBrand>
              <NavbarLinks>
                <NavbarLink href="#" isActive>
                  Prodotto
                </NavbarLink>
                <NavbarLink href="#">Prezzi</NavbarLink>
                <NavbarLink href="#">Clienti</NavbarLink>
                <NavbarLink href="#">Blog</NavbarLink>
              </NavbarLinks>
              <NavbarActions>
                <Button variant="ghost" size="sm" className="max-sm:hidden">
                  Accedi
                </Button>
                <Button size="sm">Prova gratis</Button>
                <NavbarMobileMenu>
                  <a href="#">Prodotto</a>
                  <a href="#">Prezzi</a>
                  <a href="#">Clienti</a>
                  <a href="#">Blog</a>
                </NavbarMobileMenu>
              </NavbarActions>
            </NavbarContent>
          </Navbar>
          <div className="h-40" />
        </Scene>
      </div>

      <div className="flex flex-col gap-3">
        <Label>navigation menu · mega menu</Label>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Prodotto</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[32rem] max-w-[calc(100vw-2rem)] grid-cols-2 gap-1">
                  {[
                    { title: "Dashboard", text: "KPI e grafici in tempo reale", icon: FileText },
                    { title: "Pagamenti", text: "Incassi, rimborsi e fatture", icon: Inbox },
                    { title: "Automazioni", text: "Flussi senza scrivere codice", icon: Share2 },
                    { title: "Integrazioni", text: "Oltre 80 app collegate", icon: Link2 },
                  ].map((item) => (
                    <li key={item.title}>
                      <NavigationMenuLink href="#">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-fenix-blue-3 text-fenix-blue-11">
                          <item.icon />
                        </span>
                        <span className="flex flex-col">
                          <span className="font-medium">{item.title}</span>
                          <span className="text-footnote text-muted-foreground">{item.text}</span>
                        </span>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Risorse</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-72 gap-1">
                  {["Documentazione", "Guide", "Changelog", "Community"].map((title) => (
                    <li key={title}>
                      <NavigationMenuLink href="#">
                        <span className="font-medium">{title}</span>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <Label>breadcrumb</Label>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Workspace</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Progetti</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Lancio autunno</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Label>pagination</Label>
          <Pagination className="justify-start">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
        <div className="flex flex-col gap-3">
          <Label>menubar</Label>
          <Menubar>
            {["File", "Modifica", "Vista"].map((menu) => (
              <MenubarMenu key={menu}>
                <MenubarTrigger>{menu}</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>
                    Nuovo
                    <MenubarShortcut>⌘N</MenubarShortcut>
                  </MenubarItem>
                  <MenubarItem>
                    Apri
                    <MenubarShortcut>⌘O</MenubarShortcut>
                  </MenubarItem>
                  <MenubarSeparator />
                  <MenubarItem>Esporta</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            ))}
          </Menubar>
          <Label>toolbar · solida e in vetro</Label>
          <Toolbar aria-label="Formattazione">
            <ToolbarGroup>
              <ToolbarButton aria-label="Grassetto">
                <Bold />
              </ToolbarButton>
              <ToolbarButton aria-label="Corsivo">
                <Italic />
              </ToolbarButton>
              <ToolbarButton aria-label="Sottolineato">
                <Underline />
              </ToolbarButton>
            </ToolbarGroup>
            <ToolbarSeparator />
            <ToolbarButton>
              <Link2 />
              Link
            </ToolbarButton>
          </Toolbar>
          <Scene className="p-4">
            <Toolbar material="liquid" aria-label="Azioni sul file">
              <ToolbarButton aria-label="Modifica">
                <Pencil />
              </ToolbarButton>
              <ToolbarButton aria-label="Duplica">
                <Copy />
              </ToolbarButton>
              <ToolbarButton aria-label="Condividi">
                <Share2 />
              </ToolbarButton>
              <ToolbarSeparator />
              <ToolbarButton aria-label="Elimina">
                <Trash2 />
              </ToolbarButton>
            </Toolbar>
          </Scene>
        </div>
      </div>
    </div>
  );
}

export function UiContent() {
  const releases = useMemo(() => Array.from({ length: 30 }, (_, index) => `v0.${30 - index}.0 · ${index + 2} novembre`), []);
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        <Label>context menu · tasto destro</Label>
        <ContextMenu>
          <ContextMenuTrigger className="flex h-40 items-center justify-center rounded-2xl border border-dashed border-border text-body-sm text-muted-foreground">
            Fai clic con il tasto destro qui
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>
              <Pencil />
              Rinomina
            </ContextMenuItem>
            <ContextMenuItem>
              <Copy />
              Duplica
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>
                <Share2 />
                Condividi
              </ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>Copia link</ContextMenuItem>
                <ContextMenuItem>Invia per email</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">
              <Trash2 />
              Elimina
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
        <Label>hover card</Label>
        <p className="text-body-sm">
          Progetto curato da{" "}
          <HoverCard>
            <HoverCardTrigger href="#" className="font-medium text-primary underline-offset-4 hover:underline">
              @giulia
            </HoverCardTrigger>
            <HoverCardContent>
              <div className="flex gap-3">
                <Avatar>
                  <AvatarFallback>GR</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-1">
                  <span className="font-medium">Giulia Rossi</span>
                  <span className="text-footnote text-muted-foreground">Design lead · 48 progetti</span>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>{" "}
          con il team prodotto.
        </p>
        <Label>meter · soglie</Label>
        <div className="flex flex-col gap-4">
          <Meter label="Chiamate API" value={42} />
          <Meter label="Spazio usato" value={81} />
          <Meter label="Posti del piano" value={96} />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <Label>scroll area</Label>
        <ScrollArea className="h-44 rounded-2xl border border-border bg-card">
          <ul className="p-2">
            {releases.map((release) => (
              <li key={release} className="rounded-md px-2 py-1.5 font-mono text-footnote text-muted-foreground hover:bg-accent">
                {release}
              </li>
            ))}
          </ul>
        </ScrollArea>
        <Label>collapsible</Label>
        <Collapsible className="rounded-2xl border border-border bg-card">
          <CollapsibleTrigger className="group flex w-full items-center justify-between rounded-2xl px-4 py-3 text-body-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            3 file allegati
            <ChevronsUpDown className="size-4 text-muted-foreground" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="flex flex-col gap-1 px-4 pb-3 font-mono text-footnote text-muted-foreground">
              <li>contratto-firmato.pdf · 420 KB</li>
              <li>brief-campagna.docx · 88 KB</li>
              <li>moodboard.png · 2,1 MB</li>
            </ul>
          </CollapsibleContent>
        </Collapsible>
        <Label>empty state</Label>
        <Empty>
          <EmptyHeader>
            <EmptyMedia>
              <Upload />
            </EmptyMedia>
            <EmptyTitle>Nessun file ancora</EmptyTitle>
            <EmptyDescription>Trascina qui i documenti del progetto o caricali dal computer.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">Carica file</Button>
            <Button size="sm" variant="ghost">
              Scopri come
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    </div>
  );
}

export function UiBigTable() {
  const data = useMemo(() => generateTransactions(10_000, 42), []);
  return (
    <div className="flex flex-col gap-3">
      <p className="max-w-prose text-body-sm text-muted-foreground">
        10.000 righe virtualizzate: il browser disegna solo quelle visibili. Ricerca, filtri e ordinamento lavorano su tutte.
      </p>
      <TransactionsTable data={data} virtual={{ height: 440 }} />
    </div>
  );
}
