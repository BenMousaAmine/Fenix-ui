"use client";

import { DashboardOverview } from "@/registry/fenix-ui/blocks/dashboard-overview";
import { TrialBanner } from "@/registry/fenix-ui/blocks/trial-banner";

export default function WorkspacePanoramica() {
  return (
    <div className="flex flex-col">
      <TrialBanner />
      <DashboardOverview />
    </div>
  );
}
