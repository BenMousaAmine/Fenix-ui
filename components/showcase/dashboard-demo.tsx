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
import { customersByChannel, customersByPlan, formatCurrency, generateTransactions, revenueByMonth } from "@/components/showcase/demo-data";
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
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Customers", icon: Users, badge: "1,133" },
  { label: "Transactions", icon: ArrowLeftRight, badge: "240" },
  { label: "Reports", icon: BarChart3 },
  { label: "Invoices", icon: FileText },
];

const projects = ["Fall launch", "Rebrand", "Mobile app"];

const kpis = [
  { title: "Monthly revenue", value: formatCurrency(38900), trend: "+9.3%", positive: true, note: "compared to October" },
  { title: "Active customers", value: "1,133", trend: "+4.1%", positive: true, note: "62 new this week" },
  { title: "Conversion", value: "3.8%", trend: "+0.4 pt", positive: true, note: "from trial to paid plan" },
  { title: "Churn", value: "1.9%", trend: "+0.2 pt", positive: false, note: "worth keeping an eye on" },
];

const revenueConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  costs: { label: "Costs", color: "var(--chart-2)" },
} satisfies ChartConfig;

const channelConfig = {
  customers: { label: "New customers", color: "var(--chart-1)" },
} satisfies ChartConfig;

const planConfig = {
  customers: { label: "Customers" },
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
                <span className="truncate text-caption text-sidebar-foreground/60">Business plan</span>
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>General</SidebarGroupLabel>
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
          <SidebarGroupLabel>Work</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible defaultOpen render={<SidebarMenuItem />}>
                <CollapsibleTrigger render={<SidebarMenuButton />} className="group/collapsible">
                  <FolderKanban />
                  <span>Projects</span>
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
                <SidebarMenuButton tooltip="Settings">
                  <Settings />
                  <span>Settings</span>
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
                <SidebarMenuButton tooltip="Foundations" render={<Link href="/docs/foundations" />}>
                  <Palette />
                  <span>Foundations</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Components" render={<Link href="/components" />}>
                  <CreditCard />
                  <span>Components</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="px-1 pb-1 group-data-[collapsible=icon]:hidden">
          <Meter label="Storage used" value={78} />
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
                <Avatar size="sm">
                  <AvatarFallback>JR</AvatarFallback>
                </Avatar>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate font-medium">Julia Ross</span>
                  <span className="truncate text-caption text-sidebar-foreground/60">julia@fenix.studio</span>
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="min-w-56">
                <DropdownMenuLabel>Account</DropdownMenuLabel>
                <DropdownMenuItem>
                  <Users />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  <LogOut />
                  Sign out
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
      <CommandInput placeholder="Search pages, customers or actions…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Go to">
          {navMain.map((item) => (
            <CommandItem key={item.label} onSelect={() => run(`Opening ${item.label}`)}>
              <item.icon />
              {item.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => run("New customer created")}>
            <Plus />
            New customer
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => run("Report exported")}>
            <FileText />
            Export report
            <CommandShortcut>⌘E</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => run("Light theme", () => setTheme("light"))}>
            <Sun />
            Light theme
          </CommandItem>
          <CommandItem onSelect={() => run("Dark theme", () => setTheme("dark"))}>
            <Moon />
            Dark theme
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export function DashboardDemo() {
  const transactions = useMemo(() => generateTransactions(240), []);
  const totalCustomers = customersByPlan.reduce((sum, item) => sum + item.customers, 0);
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
                <BreadcrumbPage>Overview</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm" className="w-56 justify-start text-muted-foreground max-sm:w-auto" onClick={() => setCommandOpen(true)}>
              <Search />
              <span className="max-sm:hidden">Search…</span>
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
              <h1 className="text-title-lg">Overview</h1>
              <p className="text-body-sm text-muted-foreground">November 2026 · updated 2 minutes ago</p>
            </div>
            <Button onClick={() => toast.success("Report ready", { description: "Find it in Reports → November" })}>
              <FileText />
              Export report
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
                <CardTitle>Revenue and costs</CardTitle>
                <CardDescription>Last 12 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={revenueConfig} className="aspect-auto h-72 w-full">
                  <AreaChart data={revenueByMonth} margin={{ left: 4, right: 12, top: 8 }}>
                    <defs>
                      <linearGradient id="fill-revenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-revenue)" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="var(--color-revenue)" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="fill-costs" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-costs)" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="var(--color-costs)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis tickLine={false} axisLine={false} width={48} tickFormatter={(value: number) => `${Math.round(value / 1000)}k`} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" valueFormatter={formatCurrency} />} />
                    <Area dataKey="costs" type="natural" fill="url(#fill-costs)" stroke="var(--color-costs)" strokeWidth={2} />
                    <Area dataKey="revenue" type="natural" fill="url(#fill-revenue)" stroke="var(--color-revenue)" strokeWidth={2} />
                    <ChartLegend content={<ChartLegendContent />} />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Customers by plan</CardTitle>
                <CardDescription className="font-mono tabular-nums">{totalCustomers.toLocaleString("en-US")} in total</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={planConfig} className="mx-auto aspect-square h-60">
                  <PieChart>
                    <ChartTooltip content={<ChartTooltipContent nameKey="plan" hideLabel />} />
                    <Pie data={customersByPlan} dataKey="customers" nameKey="plan" innerRadius={62} outerRadius={92} paddingAngle={3} cornerRadius={6} strokeWidth={0} />
                    <ChartLegend content={<ChartLegendContent nameKey="plan" />} />
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>New customers by channel</CardTitle>
              <CardDescription>November</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={channelConfig} className="aspect-auto h-56 w-full">
                <BarChart data={customersByChannel} margin={{ left: 4, right: 12, top: 8 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="channel" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} width={40} />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel={false} indicator="line" />} />
                  <Bar dataKey="customers" fill="var(--color-customers)" radius={[8, 8, 4, 4]} maxBarSize={56} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <section className="flex flex-col gap-3">
            <div>
              <h2 className="text-title-sm">Transactions</h2>
              <p className="text-body-sm text-muted-foreground">Sort, filter and select multiple rows for bulk actions.</p>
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
