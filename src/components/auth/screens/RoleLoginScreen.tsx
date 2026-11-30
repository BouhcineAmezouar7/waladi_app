import { useTranslations } from "next-intl";
import { authIllustrations } from "@/data/auth";
import { Link } from "@/i18n/navigation";
import type { AuthRole } from "@/types/auth";
import { LoginForm } from "../forms/LoginForm";
import { AuthDivider } from "../shared/AuthDivider";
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
        {role === "parent" ? (
          <>
            <AuthDivider>{t("newToWladi")}</AuthDivider>
            <Link href="/auth/parent/register" className="mt-4 flex min-h-13 items-center justify-center rounded-[18px] border-2 border-brand-lime px-5 text-center text-sm font-black text-[#617a08] transition hover:bg-[#f5fadf] sm:text-base">{t("createParent")}</Link>
          </>
        ) : role === "student" ? (
          <Link href="/auth/student/activate" className="flex min-h-13 items-center justify-center rounded-[18px] border-2 border-brand-lime px-5 text-center text-sm font-black text-[#617a08] transition hover:bg-[#f5fadf] sm:text-base">{t("activate")}</Link>
        ) : (
          <p className="text-center text-sm font-bold text-[#796659]">{t("invitationOnly")}</p>
        )}
      </div>
    </AuthLayout>
  );
}
