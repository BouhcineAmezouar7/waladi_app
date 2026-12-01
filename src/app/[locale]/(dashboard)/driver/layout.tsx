import { Suspense, type ReactNode } from 'react';
import { DriverShell } from '@/components/dashboard/driver/DriverShell';
import { DriverDemoProvider } from '@/components/dashboard/driver/DriverDemoProvider';
import { DashboardShellFallback } from '@/components/dashboard/layout/DashboardShellFallback';
export default function Layout({children}:{children:ReactNode}) {return <DriverDemoProvider><Suspense fallback={<DashboardShellFallback/>}><DriverShell>{children}</DriverShell></Suspense></DriverDemoProvider>;}
