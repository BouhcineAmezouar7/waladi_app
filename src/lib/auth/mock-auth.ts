import type { MockAuthResponse } from "@/types/auth";

const pause = (milliseconds = 700) => new Promise((resolve) => setTimeout(resolve, milliseconds));

export async function mockAuthenticate(identifier: string): Promise<MockAuthResponse> {
  await pause();
  const value = identifier.toLowerCase();
  const outcome = value.includes("invalid")
    ? "invalid_credentials"
    : value.includes("verify")
      ? "email_unverified"
      : value.includes("pending")
        ? "pending_approval"
        : value.includes("error")
          ? "network_error"
          : "success";
  return { outcome, reference: `demo-${Date.now()}` };
}

export async function mockSubmit(): Promise<{ ok: true; reference: string }> {
  await pause(850);
  return { ok: true, reference: `demo-${Date.now()}` };
}
