"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AppPageHeader } from "@/registry/fenix-ui/blocks/app-page-header";
import { ConnectedIntegrations } from "@/registry/fenix-ui/blocks/connected-integrations";
import { EventLog } from "@/registry/fenix-ui/blocks/event-log";
import { Webhooks } from "@/registry/fenix-ui/blocks/webhooks";
import { Button } from "@/registry/fenix-ui/ui/button";
import { toast } from "@/registry/fenix-ui/ui/toast";

export default function WorkspaceIntegrations() {
  const [tab, setTab] = useState("apps");
  return (
    <div className="flex flex-col">
      <AppPageHeader
        title="Integrations"
        description="Connected apps, webhooks for your systems and live events."
        actions={
          <Button size="sm" onClick={() => toast("Opening the integrations directory")}>
            <Plus />
            Browse apps
          </Button>
        }
        tabs={[
          { label: "Connected apps", href: "apps" },
          { label: "Webhooks", href: "webhooks" },
          { label: "Events", href: "events" },
        ]}
        activeTab={tab}
        renderLink={(href, children, props) => (
          <button type="button" onClick={() => setTab(href)} {...props}>
            {children}
          </button>
        )}
      />
      <div className="p-4 md:p-6">
        {tab === "apps" && <ConnectedIntegrations />}
        {tab === "webhooks" && <Webhooks />}
        {tab === "events" && <EventLog />}
      </div>
    </div>
  );
}
