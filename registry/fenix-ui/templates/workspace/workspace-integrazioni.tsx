"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AppPageHeader } from "@/registry/fenix-ui/blocks/app-page-header";
import { ConnectedIntegrations } from "@/registry/fenix-ui/blocks/connected-integrations";
import { EventLog } from "@/registry/fenix-ui/blocks/event-log";
import { Webhooks } from "@/registry/fenix-ui/blocks/webhooks";
import { Button } from "@/registry/fenix-ui/ui/button";
import { toast } from "@/registry/fenix-ui/ui/toast";

export default function WorkspaceIntegrazioni() {
  const [tab, setTab] = useState("app");
  return (
    <div className="flex flex-col">
      <AppPageHeader
        title="Integrazioni"
        description="App collegate, webhook per i tuoi sistemi ed eventi in diretta."
        actions={
          <Button size="sm" onClick={() => toast("Apertura della directory delle integrazioni")}>
            <Plus />
            Sfoglia le app
          </Button>
        }
        tabs={[
          { label: "App collegate", href: "app" },
          { label: "Webhook", href: "webhook" },
          { label: "Eventi", href: "eventi" },
        ]}
        activeTab={tab}
        renderLink={(href, children, props) => (
          <button type="button" onClick={() => setTab(href)} {...props}>
            {children}
          </button>
        )}
      />
      <div className="p-4 md:p-6">
        {tab === "app" && <ConnectedIntegrations />}
        {tab === "webhook" && <Webhooks />}
        {tab === "eventi" && <EventLog />}
      </div>
    </div>
  );
}
