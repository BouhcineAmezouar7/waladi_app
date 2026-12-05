import { useTranslations } from "next-intl";
import { authIllustrations } from "@/data/auth";
import type { AuthRole } from "@/types/auth";
import { LoginForm } from "../forms/LoginForm";
import { AuthLayout } from "../shared/AuthLayout";

export function RoleLoginScreen({ role }: { role: AuthRole }) {
  const t = useTranslations("Auth");

  return (
    <AuthLayout
      role={role}
      illustration={authIllustrations[role]}
      eyebrow={t(`roles.${role}.title`)}
      title={t(`pages.${role}Login.title`)}
      description={t(`pages.${role}Login.description`)}
    >
      <LoginForm role={role} />
      <div className="mt-6">
        <p className="text-center text-sm font-bold text-[#796659]">{t("invitationOnly")}</p>
      </div>
    </AuthLayout>
  );
}
