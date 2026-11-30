import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { RoleLoginScreen } from "@/components/auth/screens/RoleLoginScreen";
import { authRoleIds, isAuthRole } from "@/data/auth";

export function generateStaticParams() {
  return authRoleIds.map((role) => ({ role }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; role: string }>;
}) {
  const { locale, role } = await params;
  setRequestLocale(locale);

  if (!isAuthRole(role)) {
    notFound();
  }

  return <RoleLoginScreen role={role} />;
}
