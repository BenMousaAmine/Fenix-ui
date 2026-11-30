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
  { id: "profile", label: "Profile", icon: User },
  { id: "account", label: "Account and security", icon: KeyRound },
  { id: "team", label: "Team", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "api", label: "API keys", icon: BarChart3 },
  { id: "activity", label: "Audit log", icon: History },
];

export default function WorkspaceSettings() {
  const [section, setSection] = useState("profile");
  return (
    <SettingsLayout sections={sections} value={section} onValueChange={setSection}>
      {section === "profile" && <SettingsProfile />}
      {section === "account" && <SettingsAccount />}
      {section === "team" && <SettingsTeam />}
      {section === "notifications" && <SettingsNotifications />}
      {section === "api" && <SettingsApiKeys />}
      {section === "activity" && <AuditLog />}
    </SettingsLayout>
  );
}
