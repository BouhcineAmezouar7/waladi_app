import { Suspense, type ReactNode } from "react";
import { AdminShell } from "@/components/dashboard/admin/AdminShell";
import { AdminDemoProvider } from "@/components/dashboard/admin/AdminDemoProvider";
export default function AdminLayout({ children }: {
    children: ReactNode;
}) { return <AdminDemoProvider><Suspense fallback={null}><AdminShell>{children}</AdminShell></Suspense></AdminDemoProvider>; }
