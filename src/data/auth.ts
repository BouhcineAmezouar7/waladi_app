import type { AuthRoleDefinition } from "@/types/auth";

export const authRoles = [
  { id: "parent", image: "/images/auth/roles/parent.png", loginPath: "/auth/parent/login", registerPath: "/auth/parent/register", palette: "bg-[#d5effc]" },
  { id: "teacher", image: "/images/auth/roles/teacher.png", loginPath: "/auth/teacher/login", registerPath: "/auth/invitation/accept?role=teacher", palette: "bg-[#fff0c4]" },
  { id: "student", image: "/images/auth/roles/student.png", loginPath: "/auth/student/login", registerPath: "/auth/student/activate", palette: "bg-[#eaf6c5]" },
  { id: "school", image: "/images/auth/roles/school.png", loginPath: "/auth/school/login", registerPath: "/auth/school/register", palette: "bg-[#fce6d7]" },
  { id: "transport", image: "/images/auth/roles/transport.png", loginPath: "/auth/transport/login", registerPath: "/auth/invitation/accept?role=transport", palette: "bg-[#fff0c4]" },
] satisfies AuthRoleDefinition[];

export const authRoleIds = authRoles.map(({ id }) => id);

export function isAuthRole(value: string): value is AuthRoleDefinition["id"] {
  return authRoleIds.some((role) => role === value);
}

export const authIllustrations = {
  parent: "/images/auth/illustrations/parent-auth.webp",
  teacher: "/images/auth/illustrations/teacher-auth.webp",
  student: "/images/auth/illustrations/student-auth.webp",
  school: "/images/auth/illustrations/school-auth.webp",
  transport: "/images/auth/illustrations/transport-auth.webp",
  verify: "/images/auth/illustrations/verify-email.webp",
  reset: "/images/auth/illustrations/reset-password.webp",
  invitation: "/images/auth/illustrations/invitation.webp",
} as const;
