import type {ReactNode} from "react";
import {StudentShell} from "@/components/dashboard/student/StudentShell";
import {StudentDemoProvider} from "@/components/dashboard/student/StudentDemoProvider";
export default function Layout({children}:{children:ReactNode}){return <StudentDemoProvider><StudentShell>{children}</StudentShell></StudentDemoProvider>;}
