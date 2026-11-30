import { AuthStatusScreen } from "@/components/auth/screens/AuthStatusScreen";
export const instant = false;
export default async function Page({ searchParams }: { searchParams: Promise<{ state?: string }> }) { const { state } = await searchParams; return <AuthStatusScreen kind={state === "suspended" ? "suspended" : "error"} />; }
