"use client";

import { Fragment, useEffect, useState, type ReactElement, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  CheckSquare,
  ChevronRight,
  FileText,
  FolderOpen,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessagesSquare,
  Plus,
  Search,
  Settings,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { hueOf, initials } from "@/registry/fenix-ui/blocks/app-demo-data";
import { NotificationsPanel } from "@/registry/fenix-ui/blocks/notifications-panel";
import { ThemeToggle } from "@/registry/fenix-ui/components/theme-toggle";
import { Avatar, AvatarFallback } from "@/registry/fenix-ui/ui/avatar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/registry/fenix-ui/ui/breadcrumb";
import { Button } from "@/registry/fenix-ui/ui/button";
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
  useSidebar,
} from "@/registry/fenix-ui/ui/sidebar";

type NavLink = { label: string; href: string; icon: LucideIcon; badge?: string; items?: ReadonlyArray<{ label: string; href: string }> };

type NavSection = { label: string; items: ReadonlyArray<NavLink> };

type Command = { label: string; icon: LucideIcon; shortcut?: string; onSelect: () => void };

type UserMenuActions = {
  onProfile?: () => void;
  onSettings?: () => void;
  onSignOut?: () => void;
};

type AppShellProps = {
  children: ReactNode;
  workspace?: { name: string; plan: string };
  user?: { name: string; email: string };
  nav?: ReadonlyArray<NavSection>;
  activeHref?: string;
  breadcrumbs?: ReadonlyArray<{ label: string; href?: string }>;
  commands?: ReadonlyArray<Command>;
  storage?: number;
  headerActions?: ReactNode;
  renderLink?: (href: string) => ReactElement;
  onNavigate?: (href: string) => void;
} & UserMenuActions;

const defaultNav: ReadonlyArray<NavSection> = [
  {
    label: "General",
    items: [
      { label: "Overview", href: "#overview", icon: LayoutDashboard },
      { label: "Inbox", href: "#inbox", icon: Inbox, badge: "12" },
      { label: "Customers", href: "#customers", icon: Users, badge: "64" },
      { label: "Reports", href: "#reports", icon: BarChart3 },
    ],
  },
  {
    label: "Work",
    items: [
      { label: "Projects", href: "#projects", icon: FolderOpen, items: [{ label: "Fall launch", href: "#launch" }, { label: "Rebrand", href: "#rebrand" }, { label: "Mobile app", href: "#app" }] },
      { label: "Tasks", href: "#tasks", icon: CheckSquare },
      { label: "Documents", href: "#documents", icon: FileText },
      { label: "Chat", href: "#chat", icon: MessagesSquare },
      { label: "Settings", href: "#settings", icon: Settings },
    ],
  },
];

const anchor = (href: string) => <a href={href} />;

function CloseOnNavigate({ href }: { href?: string }) {
  const { setOpenMobile } = useSidebar();
  useEffect(() => setOpenMobile(false), [href, setOpenMobile]);
  return null;
}

function UserSummary({ user }: { user: { name: string; email: string } }) {
  return (
    <>
      <Avatar size="sm">
        <AvatarFallback className="text-white" style={{ background: `oklch(0.6 0.15 ${hueOf(user.name)})` }}>
          {initials(user.name)}
        </AvatarFallback>
      </Avatar>
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-medium">{user.name}</span>
        <span className="truncate text-caption text-sidebar-foreground/60">{user.email}</span>
      </span>
    </>
  );
}

function UserMenu({ user, onProfile, onSettings, onSignOut }: UserMenuActions & { user: { name: string; email: string } }) {
  if (!onProfile && !onSettings && !onSignOut) {
    return (
      <div className="flex items-center gap-2 overflow-hidden p-2 text-body-sm">
        <UserSummary user={user} />
      </div>
    );
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
        <UserSummary user={user} />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="min-w-56">
        <DropdownMenuLabel>Account</DropdownMenuLabel>
        {onProfile && (
          <DropdownMenuItem onClick={onProfile}>
            <User />
            Profile
          </DropdownMenuItem>
        )}
        {onSettings && (
          <DropdownMenuItem onClick={onSettings}>
            <Settings />
            Settings
          </DropdownMenuItem>
        )}
        {onSignOut && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={onSignOut}>
              <LogOut />
              Sign out
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function AppShell({
  children,
  workspace = { name: "Fenix Studio", plan: "Business plan" },
  user = { name: "Emma Carter", email: "emma@fenix.example" },
  nav = defaultNav,
  activeHref,
  breadcrumbs = [{ label: "Fenix Studio", href: "#" }, { label: "Overview" }],
  commands = [],
  storage = 68,
  headerActions,
  renderLink = anchor,
  onNavigate = (href) => window.location.assign(href),
  onProfile,
  onSettings,
  onSignOut,
}: AppShellProps) {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setCommandOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const go = (href: string) => {
    setCommandOpen(false);
    onNavigate(href);
  };

  return (
    <SidebarProvider>
      <CloseOnNavigate href={activeHref} />
      <Sidebar variant="inset" collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" tooltip={workspace.name}>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Sparkles className="size-4" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate font-semibold">{workspace.name}</span>
                  <span className="truncate text-caption text-sidebar-foreground/60">{workspace.plan}</span>
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          {nav.map((section) => (
            <SidebarGroup key={section.label}>
              <SidebarGroupLabel>{section.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {section.items.map((item) =>
                    item.items ? (
                      <Collapsible key={item.label} defaultOpen render={<SidebarMenuItem />}>
                        <CollapsibleTrigger render={<SidebarMenuButton tooltip={item.label} />} className="group/collapsible">
                          <item.icon />
                          <span>{item.label}</span>
                          <ChevronRight className="ml-auto transition-transform duration-[var(--fenix-duration-snappy)] ease-spring group-data-panel-open/collapsible:rotate-90" />
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.items.map((sub) => (
                              <SidebarMenuSubItem key={sub.label}>
                                <SidebarMenuSubButton render={renderLink(sub.href)} isActive={activeHref === sub.href}>
                                  <span>{sub.label}</span>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </Collapsible>
                    ) : (
                      <SidebarMenuItem key={item.label}>
                        <SidebarMenuButton render={renderLink(item.href)} isActive={activeHref === item.href} tooltip={item.label}>
                          <item.icon />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                        {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                      </SidebarMenuItem>
                    ),
                  )}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <div className="px-1 pb-1 group-data-[collapsible=icon]:hidden">
            <Meter label="Storage used" value={storage} />
          </div>
          <SidebarMenu>
            <SidebarMenuItem>
              <UserMenu user={user} onProfile={onProfile} onSettings={onSettings} onSignOut={onSignOut} />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 rounded-t-[inherit] border-b border-border bg-background/80 px-4 backdrop-blur-md">
          <SidebarTrigger className="-ml-1" />
          <Breadcrumb className="hidden min-w-0 sm:block">
            <BreadcrumbList>
              {breadcrumbs.map((crumb, index) => (
                <Fragment key={crumb.label}>
                  <BreadcrumbItem>{crumb.href && index < breadcrumbs.length - 1 ? <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink> : <BreadcrumbPage>{crumb.label}</BreadcrumbPage>}</BreadcrumbItem>
                  {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
                </Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
          <div className="ml-auto flex items-center gap-1.5">
            <Button variant="outline" size="sm" className="w-56 justify-start text-muted-foreground max-md:w-auto" onClick={() => setCommandOpen(true)} aria-label="Search">
              <Search />
              <span className="max-md:hidden">Search…</span>
              <KbdGroup className="ml-auto max-md:hidden">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </Button>
            {headerActions}
            <NotificationsPanel />
            <ThemeToggle className="max-lg:hidden" />
          </div>
        </header>
        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </SidebarInset>
      <CommandDialog open={commandOpen} onOpenChange={(next) => setCommandOpen(next)}>
        <CommandInput placeholder="Search pages or actions…" />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          <CommandGroup heading="Go to">
            {nav.flatMap((section) => section.items).map((item) => (
              <CommandItem key={item.href} onSelect={() => go(item.href)}>
                <item.icon />
                {item.label}
              </CommandItem>
            ))}
          </CommandGroup>
          {commands.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="Actions">
                {commands.map((command) => (
                  <CommandItem
                    key={command.label}
                    onSelect={() => {
                      setCommandOpen(false);
                      command.onSelect();
                    }}
                  >
                    <command.icon />
                    {command.label}
                    {command.shortcut && <CommandShortcut>{command.shortcut}</CommandShortcut>}
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}
          {commands.length === 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="Actions">
                <CommandItem onSelect={() => setCommandOpen(false)}>
                  <Plus />
                  New item
                  <CommandShortcut>⌘N</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </>
          )}
        </CommandList>
      </CommandDialog>
    </SidebarProvider>
  );
}

export { AppShell };
export type { AppShellProps, NavLink, NavSection };
