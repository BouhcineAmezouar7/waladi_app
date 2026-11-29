import { InvitationScreen } from "@/components/auth/shared/AuthScreens";
import type { InvitationState } from "@/types/auth";
export const instant = false;
export default async function Page({ searchParams }: { searchParams: Promise<{ state?: string }> }) { const { state } = await searchParams; const allowed: InvitationState[] = ["valid", "invalid", "expired", "used"]; return <InvitationScreen state={allowed.includes(state as InvitationState) ? state as InvitationState : "valid"} />; }
