import { Suspense, type ReactNode } from "react";
import { ParentDemoProvider } from "@/components/dashboard/parent/ParentDemoState";
import { DashboardShell } from "@/components/dashboard/layout/DashboardShell";

export default function ParentLayout({ children }: { children: ReactNode }) {
  return <ParentDemoProvider><Suspense fallback={null}><DashboardShell>{children}</DashboardShell></Suspense></ParentDemoProvider>;
}
