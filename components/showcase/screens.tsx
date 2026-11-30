"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, BarChart3, Bell, CalendarDays, CheckSquare, Columns3, CreditCard, FileText, FolderOpen, Inbox, KeyRound, LayoutDashboard, LayoutGrid, MessagesSquare, Package, Plus, Rocket, Search, Settings, ShieldCheck, Upload, User, Users } from "lucide-react";
import { AppPageHeader } from "@/registry/fenix-ui/blocks/app-page-header";
import { AppShell, type NavSection } from "@/registry/fenix-ui/blocks/app-shell";
import { AuthLayout } from "@/registry/fenix-ui/blocks/auth-layout";
import { CalendarView } from "@/registry/fenix-ui/blocks/calendar-view";
import { Chat } from "@/registry/fenix-ui/blocks/chat";
import { CrudAdmin } from "@/registry/fenix-ui/blocks/crud-admin";
import { DashboardOverview } from "@/registry/fenix-ui/blocks/dashboard-overview";
import { DataImport } from "@/registry/fenix-ui/blocks/data-import";
import { DocumentEditor } from "@/registry/fenix-ui/blocks/document-editor";
import { ErrorPage, type ErrorKind } from "@/registry/fenix-ui/blocks/error-page";
import { FileManager } from "@/registry/fenix-ui/blocks/file-manager";
import { ForgotPassword } from "@/registry/fenix-ui/blocks/forgot-password";
import { Inbox as InboxScreen } from "@/registry/fenix-ui/blocks/inbox";
import { Kanban } from "@/registry/fenix-ui/blocks/kanban";
import { LoginForm } from "@/registry/fenix-ui/blocks/login-form";
import { OnboardingChecklist } from "@/registry/fenix-ui/blocks/onboarding-checklist";
import { OnboardingWizard } from "@/registry/fenix-ui/blocks/onboarding-wizard";
import { ResourceDetail } from "@/registry/fenix-ui/blocks/resource-detail";
import { ResourceList } from "@/registry/fenix-ui/blocks/resource-list";
import { RolesPermissions } from "@/registry/fenix-ui/blocks/roles-permissions";
import { SearchResults } from "@/registry/fenix-ui/blocks/search-results";
import { SettingsAccount } from "@/registry/fenix-ui/blocks/settings-account";
import { SettingsApiKeys } from "@/registry/fenix-ui/blocks/settings-api-keys";
import { SettingsBilling } from "@/registry/fenix-ui/blocks/settings-billing";
import { SettingsLayout } from "@/registry/fenix-ui/blocks/settings-layout";
import { SettingsNotifications } from "@/registry/fenix-ui/blocks/settings-notifications";
import { SettingsProfile } from "@/registry/fenix-ui/blocks/settings-profile";
import { SettingsTeam } from "@/registry/fenix-ui/blocks/settings-team";
import { SignupForm } from "@/registry/fenix-ui/blocks/signup-form";
import { TaskList } from "@/registry/fenix-ui/blocks/task-list";
import { VerifyCode } from "@/registry/fenix-ui/blocks/verify-code";
import { SegmentedControl, SegmentedControlItem } from "@/registry/fenix-ui/ui/segmented-control";
import { Toaster, toast } from "@/registry/fenix-ui/ui/toast";
import { screens, type ScreenSlug } from "@/components/showcase/screens-meta";

const href = (slug: ScreenSlug) => `/screens/${slug}`;

const nav: ReadonlyArray<NavSection> = [
  {
    label: "General",
    items: [
      { label: "Overview", href: href("overview"), icon: LayoutDashboard },
      { label: "Inbox", href: href("inbox"), icon: Inbox, badge: "2" },
      { label: "Customers", href: href("customers"), icon: Users, items: [{ label: "List", href: href("customers") }, { label: "Customer details", href: href("customer") }] },
      { label: "Products", href: href("products"), icon: Package },
      { label: "Search", href: href("search"), icon: Search },
    ],
  },
  {
    label: "Work",
    items: [
      { label: "Tasks", href: href("tasks"), icon: CheckSquare },
      { label: "Kanban", href: href("kanban"), icon: Columns3 },
      { label: "Calendar", href: href("calendar"), icon: CalendarDays },
      { label: "Document", href: href("document"), icon: FileText },
      { label: "Files", href: href("files"), icon: FolderOpen },
      { label: "Chat", href: href("chat"), icon: MessagesSquare },
      { label: "Getting started", href: href("getting-started"), icon: Rocket },
    ],
  },
  {
    label: "Admin",
    items: [
      { label: "Import", href: href("import"), icon: Upload },
      { label: "Roles and permissions", href: href("roles"), icon: ShieldCheck },
      { label: "Settings", href: href("settings"), icon: Settings },
      { label: "Screen index", href: "/screens", icon: LayoutGrid },
    ],
  },
];

const settingsSections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "account", label: "Account and security", icon: KeyRound },
  { id: "team", label: "Team", icon: Users },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "api", label: "API keys", icon: BarChart3 },
];

function SettingsScreen() {
  const [section, setSection] = useState("profile");
  return (
    <SettingsLayout sections={settingsSections} value={section} onValueChange={setSection}>
      {section === "profile" && <SettingsProfile />}
      {section === "account" && <SettingsAccount />}
      {section === "team" && <SettingsTeam />}
      {section === "billing" && <SettingsBilling />}
      {section === "notifications" && <SettingsNotifications />}
      {section === "api" && <SettingsApiKeys />}
    </SettingsLayout>
  );
}

function ChecklistScreen() {
  return (
    <div className="flex flex-col">
      <AppPageHeader title="Getting started" description="The checklist new users see in their first days." />
      <div className="flex justify-center p-4 md:p-10">
        <OnboardingChecklist />
      </div>
    </div>
  );
}

const errorKinds: Array<{ value: ErrorKind; label: string }> = [
  { value: "404", label: "404" },
  { value: "500", label: "500" },
  { value: "offline", label: "Offline" },
  { value: "maintenance", label: "Maintenance" },
];

function ErrorsScreen() {
  const [kind, setKind] = useState<ErrorKind>("404");
  return (
    <div className="flex w-full flex-col items-center gap-2 py-8">
      <SegmentedControl aria-label="Error type" size="sm" value={kind} onValueChange={setKind}>
        {errorKinds.map((item) => (
          <SegmentedControlItem key={item.value} value={item.value}>
            {item.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <ErrorPage key={kind} kind={kind} homeHref={href("overview")} statusHref="/industries/saas" onRetry={() => toast("Retrying…")} className="w-full" />
    </div>
  );
}

function content(slug: ScreenSlug): ReactNode {
  switch (slug) {
    case "overview":
      return <DashboardOverview />;
    case "customers":
      return <ResourceList />;
    case "customer":
      return <ResourceDetail />;
    case "search":
      return <SearchResults />;
    case "products":
      return <CrudAdmin />;
    case "settings":
      return <SettingsScreen />;
    case "roles":
      return <RolesPermissions />;
    case "login":
      return <LoginForm forgotHref={href("forgot-password")} signupHref={href("signup")} />;
    case "signup":
      return <SignupForm loginHref={href("login")} />;
    case "forgot-password":
      return <ForgotPassword loginHref={href("login")} />;
    case "verify":
      return <VerifyCode />;
    case "onboarding":
      return <OnboardingWizard />;
    case "getting-started":
      return <ChecklistScreen />;
    case "inbox":
      return <InboxScreen />;
    case "chat":
      return <Chat />;
    case "files":
      return <FileManager />;
    case "document":
      return <DocumentEditor />;
    case "import":
      return <DataImport />;
    case "tasks":
      return <TaskList />;
    case "kanban":
      return (
        <div className="flex flex-col">
          <AppPageHeader title="Product board" description="This quarter's work, from the first idea to release." />
          <div className="p-4 md:p-6">
            <Kanban />
          </div>
        </div>
      );
    case "calendar":
      return (
        <div className="flex flex-col">
          <AppPageHeader title="Calendar" description="Team meetings, deadlines and appointments." />
          <div className="p-4 md:p-6">
            <CalendarView />
          </div>
        </div>
      );
    case "errors":
      return <ErrorsScreen />;
  }
}

function BackToIndex() {
  return (
    <Link href="/screens" data-material="frosted-thick" className="fixed bottom-4 right-4 z-[var(--fenix-z-toast)] inline-flex items-center gap-2 rounded-full px-4 py-2 text-footnote font-medium shadow-lg">
      <ArrowLeft className="size-4" />
      All screens
    </Link>
  );
}

export function ScreenView({ slug }: { slug: ScreenSlug }) {
  const router = useRouter();
  const meta = screens.find((screen) => screen.slug === slug);
  if (!meta) return null;

  if (meta.layout === "auth") {
    return (
      <>
        <AuthLayout>{content(slug)}</AuthLayout>
        <BackToIndex />
      </>
    );
  }

  if (meta.layout === "plain") {
    return (
      <>
        <main className="flex min-h-svh items-center justify-center bg-muted/30">{content(slug)}</main>
        <BackToIndex />
        <Toaster position="bottom-right" />
      </>
    );
  }

  return (
    <>
      <AppShell
        nav={nav}
        activeHref={href(slug)}
        breadcrumbs={[{ label: "Fenix Studio", href: href("overview") }, { label: meta.title }]}
        renderLink={(target) => <Link href={target} />}
        onNavigate={(target) => router.push(target)}
        commands={[
          { label: "New customer", icon: Plus, shortcut: "⌘N", onSelect: () => toast.success("New customer created") },
          { label: "Import from CSV", icon: Upload, onSelect: () => router.push(href("import")) },
          { label: "Invite someone", icon: Users, onSelect: () => router.push(href("settings")) },
        ]}
      >
        {content(slug)}
      </AppShell>
      <Toaster position="bottom-right" />
    </>
  );
}
