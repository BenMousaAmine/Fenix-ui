import type { Metadata } from "next";
import { DashboardDemo } from "@/components/showcase/dashboard-demo";
import { PreviewBar } from "@/components/showcase/preview-bar";

export const metadata: Metadata = {
  title: "Dashboard · Fenix UI",
  description: "A complete React dashboard with charts, KPIs, a transactions table with filters and a collapsible sidebar.",
};

export default function DashboardPage() {
  return (
    <>
      <DashboardDemo />
      <PreviewBar />
    </>
  );
}
