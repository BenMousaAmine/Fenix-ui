"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CreditCard, LayoutDashboard, Plug, Plus, Settings, Upload, Users } from "lucide-react";
import { AppShell, type NavSection } from "@/registry/fenix-ui/blocks/app-shell";
import { Toaster, toast } from "@/registry/fenix-ui/ui/toast";
import { TemplateBase, useTemplateHref, useTemplatePath } from "@/registry/fenix-ui/templates/template-link";

const titles: Record<string, string> = {
  "/": "Overview",
  "/customers": "Customers",
  "/customers/detail": "Customer details",
  "/integrations": "Integrations",
  "/billing": "Billing",
  "/settings": "Settings",
};

function Frame({ children }: { children: ReactNode }) {
  const to = useTemplateHref();
  const path = useTemplatePath();
  const router = useRouter();
  const nav: ReadonlyArray<NavSection> = [
    {
      label: "General",
      items: [
        { label: "Overview", href: to("/"), icon: LayoutDashboard },
        { label: "Customers", href: to("/customers"), icon: Users, badge: "64" },
      ],
    },
    {
      label: "Workspace",
      items: [
        { label: "Integrations", href: to("/integrations"), icon: Plug },
        { label: "Billing", href: to("/billing"), icon: CreditCard },
        { label: "Settings", href: to("/settings"), icon: Settings },
      ],
    },
  ];
  const active = path.startsWith("/customers") ? to("/customers") : to(path);
  const crumbs = path === "/customers/detail" ? [{ label: "Fenix Studio", href: to("/") }, { label: "Customers", href: to("/customers") }, { label: "Lumen Inc." }] : [{ label: "Fenix Studio", href: to("/") }, { label: titles[path] ?? "Page" }];
  return (
    <AppShell
      nav={nav}
      activeHref={active}
      breadcrumbs={crumbs}
      renderLink={(target) => <Link href={target} />}
      onNavigate={(target) => router.push(target)}
      onSettings={() => router.push(to("/settings"))}
      commands={[
        { label: "New customer", icon: Plus, shortcut: "⌘N", onSelect: () => toast.success("New customer created") },
        { label: "Import from CSV", icon: Upload, onSelect: () => router.push(to("/customers")) },
        { label: "Open billing", icon: CreditCard, onSelect: () => router.push(to("/billing")) },
      ]}
    >
      {children}
    </AppShell>
  );
}

function WorkspaceShell({ base, children }: { base: string; children: ReactNode }) {
  return (
    <TemplateBase base={base}>
      <Frame>{children}</Frame>
      <Toaster position="bottom-right" />
    </TemplateBase>
  );
}

export { WorkspaceShell };
