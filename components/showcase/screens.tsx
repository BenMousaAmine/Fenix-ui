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

const href = (slug: ScreenSlug) => `/schermate/${slug}`;

const nav: ReadonlyArray<NavSection> = [
  {
    label: "Generale",
    items: [
      { label: "Panoramica", href: href("panoramica"), icon: LayoutDashboard },
      { label: "Inbox", href: href("inbox"), icon: Inbox, badge: "2" },
      { label: "Clienti", href: href("clienti"), icon: Users, items: [{ label: "Elenco", href: href("clienti") }, { label: "Scheda cliente", href: href("cliente") }] },
      { label: "Prodotti", href: href("prodotti"), icon: Package },
      { label: "Ricerca", href: href("ricerca"), icon: Search },
    ],
  },
  {
    label: "Lavoro",
    items: [
      { label: "Attività", href: href("attivita"), icon: CheckSquare },
      { label: "Kanban", href: href("kanban"), icon: Columns3 },
      { label: "Calendario", href: href("calendario"), icon: CalendarDays },
      { label: "Documento", href: href("documento"), icon: FileText },
      { label: "File", href: href("file"), icon: FolderOpen },
      { label: "Chat", href: href("chat"), icon: MessagesSquare },
      { label: "Primi passi", href: href("primi-passi"), icon: Rocket },
    ],
  },
  {
    label: "Amministrazione",
    items: [
      { label: "Importa", href: href("importa"), icon: Upload },
      { label: "Ruoli e permessi", href: href("ruoli"), icon: ShieldCheck },
      { label: "Impostazioni", href: href("impostazioni"), icon: Settings },
      { label: "Indice schermate", href: "/schermate", icon: LayoutGrid },
    ],
  },
];

const settingsSections = [
  { id: "profilo", label: "Profilo", icon: User },
  { id: "account", label: "Account e sicurezza", icon: KeyRound },
  { id: "team", label: "Team", icon: Users },
  { id: "fatturazione", label: "Fatturazione", icon: CreditCard },
  { id: "notifiche", label: "Notifiche", icon: Bell },
  { id: "api", label: "Chiavi API", icon: BarChart3 },
];

function SettingsScreen() {
  const [section, setSection] = useState("profilo");
  return (
    <SettingsLayout sections={settingsSections} value={section} onValueChange={setSection}>
      {section === "profilo" && <SettingsProfile />}
      {section === "account" && <SettingsAccount />}
      {section === "team" && <SettingsTeam />}
      {section === "fatturazione" && <SettingsBilling />}
      {section === "notifiche" && <SettingsNotifications />}
      {section === "api" && <SettingsApiKeys />}
    </SettingsLayout>
  );
}

function ChecklistScreen() {
  return (
    <div className="flex flex-col">
      <AppPageHeader title="Primi passi" description="La checklist che vedono i nuovi utenti nei primi giorni." />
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
  { value: "maintenance", label: "Manutenzione" },
];

function ErrorsScreen() {
  const [kind, setKind] = useState<ErrorKind>("404");
  return (
    <div className="flex w-full flex-col items-center gap-2 py-8">
      <SegmentedControl aria-label="Tipo di errore" size="sm" value={kind} onValueChange={setKind}>
        {errorKinds.map((item) => (
          <SegmentedControlItem key={item.value} value={item.value}>
            {item.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <ErrorPage key={kind} kind={kind} homeHref={href("panoramica")} statusHref="/settori/saas" onRetry={() => toast("Riprovo…")} className="w-full" />
    </div>
  );
}

function content(slug: ScreenSlug): ReactNode {
  switch (slug) {
    case "panoramica":
      return <DashboardOverview />;
    case "clienti":
      return <ResourceList />;
    case "cliente":
      return <ResourceDetail />;
    case "ricerca":
      return <SearchResults />;
    case "prodotti":
      return <CrudAdmin />;
    case "impostazioni":
      return <SettingsScreen />;
    case "ruoli":
      return <RolesPermissions />;
    case "accesso":
      return <LoginForm forgotHref={href("password")} signupHref={href("registrazione")} />;
    case "registrazione":
      return <SignupForm loginHref={href("accesso")} />;
    case "password":
      return <ForgotPassword loginHref={href("accesso")} />;
    case "verifica":
      return <VerifyCode />;
    case "benvenuto":
      return <OnboardingWizard />;
    case "primi-passi":
      return <ChecklistScreen />;
    case "inbox":
      return <InboxScreen />;
    case "chat":
      return <Chat />;
    case "file":
      return <FileManager />;
    case "documento":
      return <DocumentEditor />;
    case "importa":
      return <DataImport />;
    case "attivita":
      return <TaskList />;
    case "kanban":
      return (
        <div className="flex flex-col">
          <AppPageHeader title="Bacheca del prodotto" description="Le attività del trimestre, dalla prima idea al rilascio." />
          <div className="p-4 md:p-6">
            <Kanban />
          </div>
        </div>
      );
    case "calendario":
      return (
        <div className="flex flex-col">
          <AppPageHeader title="Calendario" description="Riunioni, scadenze e appuntamenti del team." />
          <div className="p-4 md:p-6">
            <CalendarView />
          </div>
        </div>
      );
    case "errori":
      return <ErrorsScreen />;
  }
}

function BackToIndex() {
  return (
    <Link href="/schermate" data-material="frosted-thick" className="fixed bottom-4 right-4 z-[var(--fenix-z-toast)] inline-flex items-center gap-2 rounded-full px-4 py-2 text-footnote font-medium shadow-lg">
      <ArrowLeft className="size-4" />
      Tutte le schermate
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
        breadcrumbs={[{ label: "Fenix Studio", href: href("panoramica") }, { label: meta.title }]}
        renderLink={(target) => <Link href={target} />}
        onNavigate={(target) => router.push(target)}
        commands={[
          { label: "Nuovo cliente", icon: Plus, shortcut: "⌘N", onSelect: () => toast.success("Nuovo cliente creato") },
          { label: "Importa da CSV", icon: Upload, onSelect: () => router.push(href("importa")) },
          { label: "Invita una persona", icon: Users, onSelect: () => router.push(href("impostazioni")) },
        ]}
      >
        {content(slug)}
      </AppShell>
      <Toaster position="bottom-right" />
    </>
  );
}
