import type { Metadata } from "next";
import { DashboardDemo } from "@/components/showcase/dashboard-demo";

export const metadata: Metadata = {
  title: "Dashboard · Fenix UI",
};

export default function DashboardPage() {
  return <DashboardDemo />;
}
