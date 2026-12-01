import { Suspense, type ReactNode } from "react";
import { TeacherShell } from "@/components/dashboard/teacher/TeacherShell";
import { TeacherDemoProvider } from "@/components/dashboard/teacher/TeacherDemoProvider";
import { DashboardShellFallback } from "@/components/dashboard/layout/DashboardShellFallback";
export default function Layout({children}:{children:ReactNode}) { return <TeacherDemoProvider><Suspense fallback={<DashboardShellFallback/>}><TeacherShell>{children}</TeacherShell></Suspense></TeacherDemoProvider>; }
