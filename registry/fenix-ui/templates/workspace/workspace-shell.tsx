"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CreditCard, LayoutDashboard, Plug, Plus, Settings, Upload, Users } from "lucide-react";
import { AppShell, type NavSection } from "@/registry/fenix-ui/blocks/app-shell";
import { Toaster, toast } from "@/registry/fenix-ui/ui/toast";
import { TemplateBase, useTemplateHref, useTemplatePath } from "@/registry/fenix-ui/templates/template-link";

const titles: Record<string, string> = {
  "/": "Panoramica",
  "/clienti": "Clienti",
  "/clienti/scheda": "Scheda cliente",
  "/integrazioni": "Integrazioni",
  "/fatturazione": "Fatturazione",
  "/impostazioni": "Impostazioni",
};

function Frame({ children }: { children: ReactNode }) {
  const to = useTemplateHref();
  const path = useTemplatePath();
  const router = useRouter();
  const nav: ReadonlyArray<NavSection> = [
    {
      label: "Generale",
      items: [
        { label: "Panoramica", href: to("/"), icon: LayoutDashboard },
        { label: "Clienti", href: to("/clienti"), icon: Users, badge: "64" },
      ],
    },
    {
      label: "Workspace",
      items: [
        { label: "Integrazioni", href: to("/integrazioni"), icon: Plug },
        { label: "Fatturazione", href: to("/fatturazione"), icon: CreditCard },
        { label: "Impostazioni", href: to("/impostazioni"), icon: Settings },
      ],
    },
  ];
  const active = path.startsWith("/clienti") ? to("/clienti") : to(path);
  const crumbs = path === "/clienti/scheda" ? [{ label: "Fenix Studio", href: to("/") }, { label: "Clienti", href: to("/clienti") }, { label: "Lumen Srl" }] : [{ label: "Fenix Studio", href: to("/") }, { label: titles[path] ?? "Pagina" }];
  return (
    <AppShell
      nav={nav}
      activeHref={active}
      breadcrumbs={crumbs}
      renderLink={(target) => <Link href={target} />}
      onNavigate={(target) => router.push(target)}
      commands={[
        { label: "Nuovo cliente", icon: Plus, shortcut: "⌘N", onSelect: () => toast.success("Nuovo cliente creato") },
        { label: "Importa da CSV", icon: Upload, onSelect: () => router.push(to("/clienti")) },
        { label: "Apri la fatturazione", icon: CreditCard, onSelect: () => router.push(to("/fatturazione")) },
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
