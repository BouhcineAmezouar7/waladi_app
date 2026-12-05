import { useTranslations } from "next-intl";
import { authIllustrations } from "@/data/auth";
import { SchoolRegisterForm } from "../forms/SchoolRegisterForm";
import { AuthLayout } from "../shared/AuthLayout";

export function SchoolRegisterScreen() {
  const t = useTranslations("Auth");

  return (
    <AuthLayout
      role="school"
      illustration={authIllustrations.school}
      eyebrow={t("roles.school.title")}
      title={t("pages.schoolRegister.title")}
      description={t("pages.schoolRegister.description")}
      wide
    >
      <SchoolRegisterForm />
    </AuthLayout>
  );
}
