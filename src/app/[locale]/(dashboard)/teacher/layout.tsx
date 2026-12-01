import type { ReactNode } from "react";
import { TeacherShell } from "@/components/dashboard/teacher/TeacherShell";
import { TeacherDemoProvider } from "@/components/dashboard/teacher/TeacherDemoProvider";
export default function Layout({children}:{children:ReactNode}) { return <TeacherDemoProvider><TeacherShell>{children}</TeacherShell></TeacherDemoProvider>; }
