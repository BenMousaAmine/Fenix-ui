"use client";

import { useState, type ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { demoAction } from "@/components/showcase/demo-action";
import { AuditLog } from "@/registry/fenix-ui/blocks/audit-log";
import { ConnectedIntegrations } from "@/registry/fenix-ui/blocks/connected-integrations";
import { EventLog } from "@/registry/fenix-ui/blocks/event-log";
import { FeatureFlags } from "@/registry/fenix-ui/blocks/feature-flags";
import { PlanUsage } from "@/registry/fenix-ui/blocks/plan-usage";
import { StatusPage } from "@/registry/fenix-ui/blocks/status-page";
import { TrialBanner } from "@/registry/fenix-ui/blocks/trial-banner";
import { UpgradeDialog } from "@/registry/fenix-ui/blocks/upgrade-dialog";
import { Webhooks } from "@/registry/fenix-ui/blocks/webhooks";
import { WorkspaceSwitcher } from "@/registry/fenix-ui/blocks/workspace-switcher";
import { Button } from "@/registry/fenix-ui/ui/button";
import { BlockFrame } from "@/components/showcase/blocks-frame";

function Pad({ children, width = "max-w-content" }: { children: ReactNode; width?: string }) {
  return <div className={`mx-auto ${width} px-[var(--fenix-gutter)] py-10`}>{children}</div>;
}

function Resettable({ name, title, render }: { name: string; title: string; render: (key: number) => ReactNode }) {
  const [key, setKey] = useState(0);
  return (
    <BlockFrame name={name} title={title} onReset={() => setKey((value) => value + 1)}>
      {render(key)}
    </BlockFrame>
  );
}

export function SectorSaas() {
  const [upgrade, setUpgrade] = useState(false);
  return (
    <div>
      <BlockFrame name="workspace-switcher" title="Workspace switcher">
        <Pad width="max-w-xs">
          <WorkspaceSwitcher onSettings={demoAction("Workspace settings")} onCreate={demoAction("Create workspace")} />
        </Pad>
      </BlockFrame>
      <Resettable
        name="trial-banner"
        title="Free trial banner"
        render={(key) => (
          <div key={key} className="flex flex-col gap-8 py-10">
            <TrialBanner />
            <div className="mx-auto grid w-full max-w-content gap-4 px-[var(--fenix-gutter)] sm:grid-cols-2">
              <TrialBanner variant="card" className="max-w-xs" />
              <TrialBanner variant="card" daysLeft={1} className="max-w-xs" />
            </div>
          </div>
        )}
      />
      <BlockFrame name="plan-usage" title="Plan and limits">
        <Pad width="max-w-3xl">
          <PlanUsage onManage={demoAction("Manage plan")} />
        </Pad>
      </BlockFrame>
      <BlockFrame name="upgrade-dialog" title="Upgrade dialog">
        <Pad>
          <Button onClick={() => setUpgrade(true)}>
            <Sparkles />
            Open the dialog
          </Button>
          <UpgradeDialog open={upgrade} onOpenChange={setUpgrade} current="free" />
        </Pad>
      </BlockFrame>
      <Resettable name="webhooks" title="Webhooks" render={(key) => <Pad><Webhooks key={key} /></Pad>} />
      <Resettable name="event-log" title="Event log" render={(key) => <Pad><EventLog key={key} /></Pad>} />
      <BlockFrame name="audit-log" title="Audit log">
        <Pad width="max-w-3xl">
          <AuditLog onExport={demoAction("Export CSV")} />
        </Pad>
      </BlockFrame>
      <Resettable name="feature-flags" title="Feature flags" render={(key) => <Pad width="max-w-3xl"><FeatureFlags key={key} onCreate={demoAction("New flag")} /></Pad>} />
      <Resettable name="connected-integrations" title="Connected integrations" render={(key) => <Pad width="max-w-3xl"><ConnectedIntegrations key={key} /></Pad>} />
      <BlockFrame name="status-page" title="Status page">
        <Pad>
          <StatusPage />
        </Pad>
      </BlockFrame>
    </div>
  );
}
