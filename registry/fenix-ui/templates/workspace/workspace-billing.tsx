"use client";

import { AppPageHeader } from "@/registry/fenix-ui/blocks/app-page-header";
import { PlanUsage } from "@/registry/fenix-ui/blocks/plan-usage";
import { SettingsBilling } from "@/registry/fenix-ui/blocks/settings-billing";

export default function WorkspaceBilling() {
  return (
    <div className="flex flex-col">
      <AppPageHeader title="Billing" description="Plan, monthly usage, payment methods and invoices." />
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <PlanUsage />
        <SettingsBilling />
      </div>
    </div>
  );
}
