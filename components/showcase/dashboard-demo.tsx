"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Pie, PieChart, XAxis, YAxis } from "recharts";
import {
  ArrowLeftRight,
  BarChart3,
  ChevronRight,
  CreditCard,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Moon,
  Palette,
  Plus,
  Search,
  Settings,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";
import { customersByChannel, customersByPlan, formatEuro, generateTransactions, revenueByMonth } from "@/components/showcase/demo-data";
import { TransactionsTable } from "@/components/showcase/transactions-table";
import { ThemeToggle } from "@/registry/fenix-ui/components/theme-toggle";
import { Avatar, AvatarFallback } from "@/registry/fenix-ui/ui/avatar";
import { Badge } from "@/registry/fenix-ui/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/registry/fenix-ui/ui/breadcrumb";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/registry/fenix-ui/ui/card";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/registry/fenix-ui/ui/chart";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/registry/fenix-ui/ui/collapsible";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/registry/fenix-ui/ui/command";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/registry/fenix-ui/ui/dropdown-menu";
import { Kbd, KbdGroup } from "@/registry/fenix-ui/ui/kbd";
import { Meter } from "@/registry/fenix-ui/ui/meter";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/registry/fenix-ui/ui/sidebar";
import { Toaster, toast } from "@/registry/fenix-ui/ui/toast";

const navMain = [
  { label: "Panoramica", icon: LayoutDashboard, active: true },
  { label: "Clienti", icon: Users, badge: "1.133" },
  { label: "Transazioni", icon: ArrowLeftRight, badge: "240" },
  { label: "Report", icon: BarChart3 },
  { label: "Fatture", icon: FileText },
];

const projects = ["Lancio autunno", "Rebrand", "App mobile"];

const kpis = [
  { title: "Ricavi del mese", value: formatEuro(38900), trend: "+9,3%", positive: true, note: "rispetto a ottobre" },
  { title: "Clienti attivi", value: "1.133", trend: "+4,1%", positive: true, note: "62 nuovi questa settimana" },
  { title: "Conversione", value: "3,8%", trend: "+0,4 pt", positive: true, note: "dalla prova al piano a pagamento" },
  { title: "Abbandono", value: "1,9%", trend: "+0,2 pt", positive: false, note: "da tenere d'occhio" },
];

const revenueConfig = {
  ricavi: { label: "Ricavi", color: "var(--chart-1)" },
  costi: { label: "Costi", color: "var(--chart-2)" },
} satisfies ChartConfig;

const channelConfig = {
  clienti: { label: "Nuovi clienti", color: "var(--chart-1)" },
} satisfies ChartConfig;

const planConfig = {
  clienti: { label: "Clienti" },
  free: { label: "Free", color: "var(--chart-2)" },
  pro: { label: "Pro", color: "var(--chart-1)" },
  business: { label: "Business", color: "var(--chart-4)" },
} satisfies ChartConfig;

function AppSidebar() {
  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="Fenix Studio">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="size-4" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate font-semibold">Fenix Studio</span>
                <span className="truncate text-caption text-sidebar-foreground/60">Piano Business</span>
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Generale</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navMain.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton isActive={item.active} tooltip={item.label}>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                  {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Lavoro</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible defaultOpen render={<SidebarMenuItem />}>
                <CollapsibleTrigger render={<SidebarMenuButton />} className="group/collapsible">
                  <FolderKanban />
                  <span>Progetti</span>
                  <ChevronRight className="ml-auto transition-transform duration-[var(--fenix-duration-snappy)] ease-spring group-data-panel-open/collapsible:rotate-90" />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {projects.map((project) => (
                      <SidebarMenuSubItem key={project}>
                        <SidebarMenuSubButton href="#">
                          <span>{project}</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Impostazioni">
                  <Settings />
                  <span>Impostazioni</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Fenix UI</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Fondamenta" render={<Link href="/" />}>
                  <Palette />
                  <span>Fondamenta</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Componenti" render={<Link href="/componenti" />}>
                  <CreditCard />
                  <span>Componenti</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="px-1 pb-1 group-data-[collapsible=icon]:hidden">
          <Meter label="Spazio usato" value={78} />
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
                <Avatar size="sm">
                  <AvatarFallback>GR</AvatarFallback>
                </Avatar>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate font-medium">Giulia Rossi</span>
                  <span className="truncate text-caption text-sidebar-foreground/60">giulia@fenix.studio</span>
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="min-w-56">
                <DropdownMenuLabel>Account</DropdownMenuLabel>
                <DropdownMenuItem>
                  <Users />
                  Profilo
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings />
                  Impostazioni
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  <LogOut />
                  Esci
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { setTheme } = useTheme();
  const run = (message: string, action?: () => void) => {
    onOpenChange(false);
    action?.();
    toast(message);
  };
  return (
    <CommandDialog open={open} onOpenChange={(next) => onOpenChange(next)}>
      <CommandInput placeholder="Cerca pagine, clienti o azioni…" />
      <CommandList>
        <CommandEmpty>Nessun risultato.</CommandEmpty>
        <CommandGroup heading="Vai a">
          {navMain.map((item) => (
            <CommandItem key={item.label} onSelect={() => run(`Apro ${item.label}`)}>
              <item.icon />
              {item.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Azioni">
          <CommandItem onSelect={() => run("Nuovo cliente creato")}>
            <Plus />
            Nuovo cliente
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => run("Report esportato")}>
            <FileText />
            Esporta report
            <CommandShortcut>⌘E</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => run("Tema chiaro", () => setTheme("light"))}>
            <Sun />
            Tema chiaro
          </CommandItem>
          <CommandItem onSelect={() => run("Tema scuro", () => setTheme("dark"))}>
            <Moon />
            Tema scuro
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export function DashboardDemo() {
  const transactions = useMemo(() => generateTransactions(240), []);
  const totalCustomers = customersByPlan.reduce((sum, item) => sum + item.clienti, 0);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setCommandOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 rounded-t-[inherit] border-b border-border bg-background/80 px-4 backdrop-blur-md">
          <SidebarTrigger className="-ml-1" />
          <Breadcrumb className="hidden sm:block">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Fenix Studio</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Panoramica</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm" className="w-56 justify-start text-muted-foreground max-sm:w-auto" onClick={() => setCommandOpen(true)}>
              <Search />
              <span className="max-sm:hidden">Cerca…</span>
              <KbdGroup className="ml-auto max-sm:hidden">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </Button>
            <ThemeToggle className="max-md:hidden" />
          </div>
        </header>

        <div className="flex flex-col gap-6 p-4 md:p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-title-lg">Panoramica</h1>
              <p className="text-body-sm text-muted-foreground">Novembre 2026 · aggiornato 2 minuti fa</p>
            </div>
            <Button onClick={() => toast.success("Report pronto", { description: "Lo trovi in Report → Novembre" })}>
              <FileText />
              Esporta report
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {kpis.map((kpi) => (
              <Card key={kpi.title} className="gap-3">
                <CardHeader>
                  <CardDescription>{kpi.title}</CardDescription>
                  <CardAction>
                    <Badge variant={kpi.positive ? "success" : "danger"} size="sm">
                      {kpi.trend}
                    </Badge>
                  </CardAction>
                </CardHeader>
                <CardContent className="flex flex-col gap-1">
                  <span className="font-mono text-title-lg tabular-nums">{kpi.value}</span>
                  <span className="text-footnote text-muted-foreground">{kpi.note}</span>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Ricavi e costi</CardTitle>
                <CardDescription>Ultimi 12 mesi</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={revenueConfig} className="aspect-auto h-72 w-full">
                  <AreaChart data={revenueByMonth} margin={{ left: 4, right: 12, top: 8 }}>
                    <defs>
                      <linearGradient id="fill-ricavi" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-ricavi)" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="var(--color-ricavi)" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="fill-costi" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-costi)" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="var(--color-costi)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="mese" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickLine={false} axisLine={false} width={48} tickFormatter={(value: number) => `${Math.round(value / 1000)}k`} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" valueFormatter={formatEuro} />} />
                    <Area dataKey="costi" type="natural" fill="url(#fill-costi)" stroke="var(--color-costi)" strokeWidth={2} />
                    <Area dataKey="ricavi" type="natural" fill="url(#fill-ricavi)" stroke="var(--color-ricavi)" strokeWidth={2} />
                    <ChartLegend content={<ChartLegendContent />} />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Clienti per piano</CardTitle>
                <CardDescription className="font-mono tabular-nums">{totalCustomers.toLocaleString("it-IT")} in totale</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={planConfig} className="mx-auto aspect-square h-60">
                  <PieChart>
                    <ChartTooltip content={<ChartTooltipContent nameKey="piano" hideLabel />} />
                    <Pie data={customersByPlan} dataKey="clienti" nameKey="piano" innerRadius={62} outerRadius={92} paddingAngle={3} cornerRadius={6} strokeWidth={0} />
                    <ChartLegend content={<ChartLegendContent nameKey="piano" />} />
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Nuovi clienti per canale</CardTitle>
              <CardDescription>Novembre</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={channelConfig} className="aspect-auto h-56 w-full">
                <BarChart data={customersByChannel} margin={{ left: 4, right: 12, top: 8 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="canale" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} width={40} />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel={false} indicator="line" />} />
                  <Bar dataKey="clienti" fill="var(--color-clienti)" radius={[8, 8, 4, 4]} maxBarSize={56} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <section className="flex flex-col gap-3">
            <div>
              <h2 className="text-title-sm">Transazioni</h2>
              <p className="text-body-sm text-muted-foreground">Ordina, filtra, seleziona più righe per le azioni di massa.</p>
            </div>
            <TransactionsTable data={transactions} />
          </section>
        </div>
      </SidebarInset>
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <Toaster position="bottom-right" />
    </SidebarProvider>
  );
}
