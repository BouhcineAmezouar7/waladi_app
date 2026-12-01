import { Suspense, type ReactNode } from "react";
import { SchoolDemoProvider } from "@/components/dashboard/school/SchoolDemoProvider";
import { SchoolShell } from "@/components/dashboard/school/SchoolShell";
import { DashboardShellFallback } from "@/components/dashboard/layout/DashboardShellFallback";
export default function SchoolLayout({children}:{children:ReactNode}){return <SchoolDemoProvider><Suspense fallback={<DashboardShellFallback />}><SchoolShell>{children}</SchoolShell></Suspense></SchoolDemoProvider>;}
