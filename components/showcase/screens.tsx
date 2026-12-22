"use client";

import { useCallback, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BarChart3, Bell, CalendarDays, CheckSquare, Columns3, CreditCard, FileText, FolderOpen, Inbox, KeyRound, LayoutDashboard, LayoutGrid, MessagesSquare, Package, Plus, Rocket, Search, Settings, ShieldCheck, Upload, User, Users } from "lucide-react";
import { demoAction } from "@/components/showcase/demo-action";
import { generateCustomers, type Customer } from "@/registry/fenix-ui/blocks/app-demo-data";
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
import { FormStates, type ProfileValues } from "@/registry/fenix-ui/blocks/form-states";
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

const href = (slug: ScreenSlug) => `/templates/screens/${slug}`;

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
      { label: "Screen index", href: "/templates#screens", icon: LayoutGrid },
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
      {section === "account" && <SettingsAccount onChangeEmail={demoAction("Change email")} onDeleteAccount={demoAction("Delete account")} />}
      {section === "team" && <SettingsTeam onResendInvite={demoAction("Resend invite")} />}
      {section === "billing" && <SettingsBilling onAddMethod={demoAction("Add payment method")} onEditDetails={demoAction("Edit billing details")} onDownloadInvoice={demoAction("Download invoice")} />}
      {section === "notifications" && <SettingsNotifications />}
      {section === "api" && <SettingsApiKeys />}
    </SettingsLayout>
  );
}

function CustomersScreen() {
  const router = useRouter();
  const [customers, setCustomers] = useState(() => generateCustomers());

  const archive = useCallback((customer: Customer) => {
    setCustomers((current) => current.filter((item) => item.id !== customer.id));
    toast(`${customer.company} archived`, { action: { label: "Undo", onClick: () => setCustomers((current) => generateCustomers().filter((item) => item.id === customer.id || current.some((entry) => entry.id === item.id))) } });
  }, []);
  const openDetail = useCallback(() => router.push(href("customer")), [router]);

  return <ResourceList data={customers} onImport={() => router.push(href("import"))} onCreate={demoAction("New customer")} onOpen={openDetail} onArchive={archive} onExport={demoAction("Export customers")} onAssign={demoAction("Assign to me")} />;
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
      <ErrorPage key={kind} kind={kind} homeHref={href("overview")} statusHref="/blocks/saas#status-page" onRetry={() => toast("Retrying…")} className="w-full" />
    </div>
  );
}

const takenUsernames = ["admin", "fenix"];

function wait(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}

function FormScreen() {
  const [server, setServer] = useState<"saves" | "fails">("saves");
  const [access, setAccess] = useState<"edit" | "view">("edit");

  const save = async (values: ProfileValues) => {
    await wait(1200);
    if (server === "fails") throw new Error("The server did not answer");
    if (takenUsernames.includes(values.username)) return { fieldErrors: { username: "This username is taken. Try another one." } };
  };

  return (
    <div className="flex flex-col">
      <AppPageHeader
        title="Form states"
        description="Empty a field, try the username admin, or let the server fail."
        actions={
          <div className="flex flex-wrap gap-2">
            <SegmentedControl aria-label="Server answer" size="sm" value={server} onValueChange={setServer}>
              <SegmentedControlItem value="saves">Server saves</SegmentedControlItem>
              <SegmentedControlItem value="fails">Server fails</SegmentedControlItem>
            </SegmentedControl>
            <SegmentedControl aria-label="Access" size="sm" value={access} onValueChange={setAccess}>
              <SegmentedControlItem value="edit">Can edit</SegmentedControlItem>
              <SegmentedControlItem value="view">View only</SegmentedControlItem>
            </SegmentedControl>
          </div>
        }
      />
      <div className="flex justify-center p-4 md:p-10">
        <FormStates key={access} readOnly={access === "view"} onSave={save} />
      </div>
    </div>
  );
}

function content(slug: ScreenSlug): ReactNode {
  switch (slug) {
    case "overview":
      return <DashboardOverview onExport={demoAction("Export")} onCreateCustomer={demoAction("New customer")} />;
    case "customers":
      return <CustomersScreen />;
    case "customer":
      return <ResourceDetail onEdit={demoAction("Edit customer")} onExport={demoAction("Export data")} onArchive={demoAction("Archive customer")} />;
    case "search":
      return <SearchResults />;
    case "products":
      return <CrudAdmin />;
    case "settings":
      return <SettingsScreen />;
    case "roles":
      return <RolesPermissions />;
    case "login":
      return <LoginForm forgotHref={href("forgot-password")} signupHref={href("signup")} onPasskey={demoAction("Sign in with a passkey")} onSso={demoAction("Sign in with company SSO")} />;
    case "signup":
      return <SignupForm loginHref={href("login")} />;
    case "forgot-password":
      return <ForgotPassword loginHref={href("login")} />;
    case "verify":
      return <VerifyCode />;
    case "onboarding":
      return <OnboardingWizard onOpenWorkspace={demoAction("Go to workspace")} />;
    case "getting-started":
      return <ChecklistScreen />;
    case "inbox":
      return <InboxScreen />;
    case "chat":
      return <Chat />;
    case "files":
      return <FileManager onDownload={demoAction("Download file")} onShare={demoAction("Share file")} />;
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
    case "form":
      return <FormScreen />;
  }
}

export function ScreenView({ slug }: { slug: ScreenSlug }) {
  const router = useRouter();
  const meta = screens.find((screen) => screen.slug === slug);
  if (!meta) return null;

  if (meta.layout === "auth") {
    return (
      <>
        <AuthLayout>{content(slug)}</AuthLayout>
        <Toaster position="bottom-right" />
      </>
    );
  }

  if (meta.layout === "plain") {
    return (
      <>
        <main className="flex min-h-svh items-center justify-center bg-muted/30">{content(slug)}</main>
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
        onProfile={() => router.push(href("settings"))}
        onSettings={() => router.push(href("settings"))}
        onSignOut={() => router.push(href("login"))}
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
