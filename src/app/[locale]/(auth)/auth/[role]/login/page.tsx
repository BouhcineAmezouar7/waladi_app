import { notFound } from "next/navigation";
import { RoleLoginScreen } from "@/components/auth/screens/RoleLoginScreen";
import { authRoleIds, isAuthRole } from "@/data/auth";

export function generateStaticParams() {
  return authRoleIds.map((role) => ({ role }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;

  if (!isAuthRole(role)) {
    notFound();
  }

  return <RoleLoginScreen role={role} />;
}
