export type AuthIntent = "login" | "register";

export type AuthRole = "parent" | "teacher" | "student" | "school" | "transport";

export type MockAuthOutcome =
  | "success"
  | "invalid_credentials"
  | "email_unverified"
  | "pending_approval"
  | "network_error";

export interface AuthRoleDefinition {
  id: AuthRole;
  image: string;
  loginPath: string;
  registerPath: string;
  palette: string;
}

export interface MockAuthResponse {
  outcome: MockAuthOutcome;
  reference: string;
}

export type InvitationState = "valid" | "invalid" | "expired" | "used";
