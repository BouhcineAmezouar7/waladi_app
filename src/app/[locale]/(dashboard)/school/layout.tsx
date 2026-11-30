import { Suspense, type ReactNode } from "react";
import { SchoolDemoProvider } from "@/components/dashboard/school/SchoolDemoProvider";
import { SchoolShell } from "@/components/dashboard/school/SchoolShell";
export default function SchoolLayout({children}:{children:ReactNode}){return <SchoolDemoProvider><Suspense fallback={null}><SchoolShell>{children}</SchoolShell></Suspense></SchoolDemoProvider>;}
