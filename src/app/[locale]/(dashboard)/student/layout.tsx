import {Suspense, type ReactNode} from "react";
import {StudentShell} from "@/components/dashboard/student/StudentShell";
import {StudentDemoProvider} from "@/components/dashboard/student/StudentDemoProvider";
import {DashboardShellFallback} from "@/components/dashboard/layout/DashboardShellFallback";
export default function Layout({children}:{children:ReactNode}){return <StudentDemoProvider><Suspense fallback={<DashboardShellFallback/>}><StudentShell>{children}</StudentShell></Suspense></StudentDemoProvider>;}
