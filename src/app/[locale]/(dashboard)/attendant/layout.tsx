import type {ReactNode} from "react";
import {AttendantShell} from "@/components/dashboard/attendant/AttendantShell";
import {AttendantDemoProvider} from "@/components/dashboard/attendant/AttendantDemoProvider";
export default function Layout({children}:{children:ReactNode}){return <AttendantDemoProvider><AttendantShell>{children}</AttendantShell></AttendantDemoProvider>;}
