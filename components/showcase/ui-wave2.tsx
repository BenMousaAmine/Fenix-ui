"use client";

import { useMemo, useState } from "react";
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

const cities = ["New York", "San Francisco", "Chicago", "Miami", "Austin", "Boston", "Portland", "Philadelphia", "Los Angeles", "San Diego", "Denver", "Seattle"];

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
          <FieldLabel>City · combobox</FieldLabel>
          <Combobox items={cities}>
            <ComboboxInput placeholder="Search a city" showClear />
            <ComboboxContent>
              <ComboboxEmpty>No city found.</ComboboxEmpty>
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
          <FieldLabel>Offices · multiple choice</FieldLabel>
          <Combobox items={cities} multiple defaultValue={["New York", "San Francisco"]}>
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
              <ComboboxChipsInput placeholder="Add" />
            </ComboboxChips>
            <ComboboxContent anchor={anchor}>
              <ComboboxEmpty>No city found.</ComboboxEmpty>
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
          <FieldLabel>Delivery date</FieldLabel>
          <DatePicker value={date} onValueChange={setDate} />
        </Field>
        <Field>
          <FieldLabel>Report period</FieldLabel>
          <DateRangePicker value={range} onValueChange={setRange} />
        </Field>
        <div className="flex flex-wrap gap-8">
          <Field className="w-auto">
            <FieldLabel>Seats</FieldLabel>
            <NumberInput defaultValue={5} min={1} max={50} />
          </Field>
          <div className="flex flex-col gap-1.5">
            <span className="text-body-sm font-medium">Verification code</span>
            <OtpInput aria-label="6-digit verification code" />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <Label>calendar · inline</Label>
        <div className="w-fit rounded-2xl border border-border bg-card shadow-xs">
          <Calendar mode="single" selected={inline} onSelect={setInline} />
        </div>
      </div>
    </div>
  );
}

export function UiNavigation() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <Label>navbar · glass, hides on scroll down, mobile menu</Label>
        <Scene className="p-0">
          <Navbar alwaysMaterial hideOnScroll={false} className="relative">
            <NavbarContent>
              <NavbarBrand href="#">
                Fenix <span className="text-primary">UI</span>
              </NavbarBrand>
              <NavbarLinks>
                <NavbarLink href="#" isActive>
                  Product
                </NavbarLink>
                <NavbarLink href="#">Pricing</NavbarLink>
                <NavbarLink href="#">Customers</NavbarLink>
                <NavbarLink href="#">Blog</NavbarLink>
              </NavbarLinks>
              <NavbarActions>
                <Button variant="ghost" size="sm" className="max-sm:hidden">
                  Sign in
                </Button>
                <Button size="sm">Try for free</Button>
                <NavbarMobileMenu>
                  <a href="#">Product</a>
                  <a href="#">Pricing</a>
                  <a href="#">Customers</a>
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
              <NavigationMenuTrigger>Product</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[32rem] max-w-[calc(100vw-2rem)] grid-cols-2 gap-1">
                  {[
                    { title: "Dashboard", text: "Real-time KPIs and charts", icon: FileText },
                    { title: "Payments", text: "Collections, refunds and invoices", icon: Inbox },
                    { title: "Automations", text: "Workflows without writing code", icon: Share2 },
                    { title: "Integrations", text: "Over 80 connected apps", icon: Link2 },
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
              <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-72 gap-1">
                  {["Documentation", "Guides", "Changelog", "Community"].map((title) => (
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
                <BreadcrumbLink href="#">Projects</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Fall launch</BreadcrumbPage>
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
            {["File", "Edit", "View"].map((menu) => (
              <MenubarMenu key={menu}>
                <MenubarTrigger>{menu}</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>
                    New
                    <MenubarShortcut>⌘N</MenubarShortcut>
                  </MenubarItem>
                  <MenubarItem>
                    Open
                    <MenubarShortcut>⌘O</MenubarShortcut>
                  </MenubarItem>
                  <MenubarSeparator />
                  <MenubarItem>Export</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            ))}
          </Menubar>
          <Label>toolbar · solid and glass</Label>
          <Toolbar aria-label="Formatting">
            <ToolbarGroup>
              <ToolbarButton aria-label="Bold">
                <Bold />
              </ToolbarButton>
              <ToolbarButton aria-label="Italic">
                <Italic />
              </ToolbarButton>
              <ToolbarButton aria-label="Underline">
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
            <Toolbar material="liquid" aria-label="File actions">
              <ToolbarButton aria-label="Edit">
                <Pencil />
              </ToolbarButton>
              <ToolbarButton aria-label="Duplicate">
                <Copy />
              </ToolbarButton>
              <ToolbarButton aria-label="Share">
                <Share2 />
              </ToolbarButton>
              <ToolbarSeparator />
              <ToolbarButton aria-label="Delete">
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
  const releases = useMemo(() => Array.from({ length: 30 }, (_, index) => `v0.${30 - index}.0 · November ${index + 2}`), []);
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        <Label>context menu · right click</Label>
        <ContextMenu>
          <ContextMenuTrigger className="flex h-40 items-center justify-center rounded-2xl border border-dashed border-border text-body-sm text-muted-foreground">
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>
              <Pencil />
              Rename
            </ContextMenuItem>
            <ContextMenuItem>
              <Copy />
              Duplicate
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>
                <Share2 />
                Share
              </ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>Copy link</ContextMenuItem>
                <ContextMenuItem>Send by email</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">
              <Trash2 />
              Delete
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
        <Label>hover card</Label>
        <p className="text-body-sm">
          Project led by{" "}
          <HoverCard>
            <HoverCardTrigger href="#" className="font-medium text-primary underline-offset-4 hover:underline">
              @julia
            </HoverCardTrigger>
            <HoverCardContent>
              <div className="flex gap-3">
                <Avatar>
                  <AvatarFallback>JR</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-1">
                  <span className="font-medium">Julia Ross</span>
                  <span className="text-footnote text-muted-foreground">Design lead · 48 projects</span>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>{" "}
          with the product team.
        </p>
        <Label>meter · thresholds</Label>
        <div className="flex flex-col gap-4">
          <Meter label="API calls" value={42} />
          <Meter label="Storage used" value={81} />
          <Meter label="Plan seats" value={96} />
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
            3 attached files
            <ChevronsUpDown className="size-4 text-muted-foreground" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="flex flex-col gap-1 px-4 pb-3 font-mono text-footnote text-muted-foreground">
              <li>signed-contract.pdf · 420 KB</li>
              <li>campaign-brief.docx · 88 KB</li>
              <li>moodboard.png · 2.1 MB</li>
            </ul>
          </CollapsibleContent>
        </Collapsible>
        <Label>empty state</Label>
        <Empty>
          <EmptyHeader>
            <EmptyMedia>
              <Upload />
            </EmptyMedia>
            <EmptyTitle>No files yet</EmptyTitle>
            <EmptyDescription>Drag the project documents here or upload them from your computer.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">Upload files</Button>
            <Button size="sm" variant="ghost">
              Learn how
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    </div>
  );
}

export function UiBigTable() {
  const data = useMemo(() => generateTransactions(10_000, 42), []);
  return <TransactionsTable data={data} virtual={{ height: 440 }} />;
}
