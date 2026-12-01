import {Suspense, type ReactNode} from "react";
import {AttendantShell} from "@/components/dashboard/attendant/AttendantShell";
import {AttendantDemoProvider} from "@/components/dashboard/attendant/AttendantDemoProvider";
import {DashboardShellFallback} from "@/components/dashboard/layout/DashboardShellFallback";
export default function Layout({children}:{children:ReactNode}){return <AttendantDemoProvider><Suspense fallback={<DashboardShellFallback/>}><AttendantShell>{children}</AttendantShell></Suspense></AttendantDemoProvider>;}
