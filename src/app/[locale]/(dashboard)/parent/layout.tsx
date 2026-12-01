import { Suspense, type ReactNode } from "react";
import { ParentDemoProvider } from "@/components/dashboard/parent/ParentDemoState";
import { DashboardShell } from "@/components/dashboard/layout/DashboardShell";
import { DashboardShellFallback } from "@/components/dashboard/layout/DashboardShellFallback";

export default function ParentLayout({ children }: { children: ReactNode }) {
  return <ParentDemoProvider><Suspense fallback={<DashboardShellFallback />}><DashboardShell>{children}</DashboardShell></Suspense></ParentDemoProvider>;
}
