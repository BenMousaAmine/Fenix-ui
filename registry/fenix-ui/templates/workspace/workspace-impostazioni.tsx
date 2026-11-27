"use client";

import { useState } from "react";
import { BarChart3, Bell, History, KeyRound, User, Users } from "lucide-react";
import { AuditLog } from "@/registry/fenix-ui/blocks/audit-log";
import { SettingsAccount } from "@/registry/fenix-ui/blocks/settings-account";
import { SettingsApiKeys } from "@/registry/fenix-ui/blocks/settings-api-keys";
import { SettingsLayout } from "@/registry/fenix-ui/blocks/settings-layout";
import { SettingsNotifications } from "@/registry/fenix-ui/blocks/settings-notifications";
import { SettingsProfile } from "@/registry/fenix-ui/blocks/settings-profile";
import { SettingsTeam } from "@/registry/fenix-ui/blocks/settings-team";

const sections = [
  { id: "profilo", label: "Profilo", icon: User },
  { id: "account", label: "Account e sicurezza", icon: KeyRound },
  { id: "team", label: "Team", icon: Users },
  { id: "notifiche", label: "Notifiche", icon: Bell },
  { id: "api", label: "Chiavi API", icon: BarChart3 },
  { id: "attivita", label: "Registro attività", icon: History },
];

export default function WorkspaceImpostazioni() {
  const [section, setSection] = useState("profilo");
  return (
    <SettingsLayout sections={sections} value={section} onValueChange={setSection}>
      {section === "profilo" && <SettingsProfile />}
      {section === "account" && <SettingsAccount />}
      {section === "team" && <SettingsTeam />}
      {section === "notifiche" && <SettingsNotifications />}
      {section === "api" && <SettingsApiKeys />}
      {section === "attivita" && <AuditLog />}
    </SettingsLayout>
  );
}
