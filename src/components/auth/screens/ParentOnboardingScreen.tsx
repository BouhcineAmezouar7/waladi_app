import { useTranslations } from "next-intl";
import { authIllustrations } from "@/data/auth";
import { LinkChildForm } from "../forms/LinkChildForm";
import { AuthLayout } from "../shared/AuthLayout";

export function ParentOnboardingScreen() {
  const t = useTranslations("Auth");

  return (
    <AuthLayout
      role="parent"
      illustration={authIllustrations.parent}
      eyebrow={t("onboarding")}
      title={t("pages.onboarding.title")}
      description={t("pages.onboarding.description")}
    >
      <LinkChildForm />
    </AuthLayout>
  );
}
