import { useTranslations } from "next-intl";
import { authIllustrations } from "@/data/auth";
import { Link } from "@/i18n/navigation";
import { ParentRegisterForm } from "../forms/ParentRegisterForm";
import { SchoolRegisterForm } from "../forms/SchoolRegisterForm";
import { StudentActivationForm } from "../forms/StudentActivationForm";
import { AuthLayout } from "../shared/AuthLayout";
import { AuthDivider } from "../shared/AuthDivider";

export function ParentRegisterScreen() {
  const t = useTranslations("Auth");

  return (
    <AuthLayout
      role="parent"
      illustration={authIllustrations.parent}
      eyebrow={t("roles.parent.title")}
      title={t("pages.parentRegister.title")}
      description={t("pages.parentRegister.description")}
      wide
    >
      <ParentRegisterForm />
      <div className="mt-6">
        <AuthDivider>{t("alreadyHaveAccount")}</AuthDivider>
        <Link href="/auth/parent/login" className="mx-auto mt-3 block w-fit font-black text-[#d65b00] underline decoration-[#ff7900]/35 underline-offset-4 hover:decoration-brand-orange">{t("loginInstead")}</Link>
      </div>
    </AuthLayout>
  );
}

export function StudentActivationScreen() {
  const t = useTranslations("Auth");

  return (
    <AuthLayout
      role="student"
      illustration={authIllustrations.student}
      eyebrow={t("roles.student.title")}
      title={t("pages.studentActivate.title")}
      description={t("pages.studentActivate.description")}
    >
      <StudentActivationForm />
    </AuthLayout>
  );
}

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
