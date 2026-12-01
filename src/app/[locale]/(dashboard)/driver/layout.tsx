import type { ReactNode } from 'react';
import { DriverShell } from '@/components/dashboard/driver/DriverShell';
import { DriverDemoProvider } from '@/components/dashboard/driver/DriverDemoProvider';
export default function Layout({children}:{children:ReactNode}) {return <DriverDemoProvider><DriverShell>{children}</DriverShell></DriverDemoProvider>;}
