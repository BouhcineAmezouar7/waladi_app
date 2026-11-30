import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/layout/DashboardShell";

export default function ParentDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <DashboardShell>{children}</DashboardShell>;
}
