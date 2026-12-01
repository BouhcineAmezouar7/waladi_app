import { Suspense, type ReactNode } from "react";
import { AdminShell } from "@/components/dashboard/admin/AdminShell";
import { AdminDemoProvider } from "@/components/dashboard/admin/AdminDemoProvider";
import { DashboardShellFallback } from "@/components/dashboard/layout/DashboardShellFallback";
export default function AdminLayout({ children }: {
    children: ReactNode;
}) { return <AdminDemoProvider><Suspense fallback={<DashboardShellFallback />}><AdminShell>{children}</AdminShell></Suspense></AdminDemoProvider>; }
