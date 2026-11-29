import { AuthStatusScreen } from "@/components/auth/shared/AuthScreens";
export const instant = false;
export default async function Page({ searchParams }: { searchParams: Promise<{ state?: string }> }) { const { state } = await searchParams; return <AuthStatusScreen kind={state === "suspended" ? "suspended" : "error"} />; }
