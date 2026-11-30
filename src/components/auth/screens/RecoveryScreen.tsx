import { useTranslations } from "next-intl";
import { authIllustrations } from "@/data/auth";
import { RecoveryForm } from "../forms/RecoveryForm";
import { AuthLayout } from "../shared/AuthLayout";

export function RecoveryScreen({ mode }: { mode: "forgot" | "reset" }) {
  const t = useTranslations("Auth");

  return (
    <AuthLayout
      illustration={authIllustrations.reset}
      eyebrow={t("security")}
      title={t(`pages.${mode}.title`)}
      description={t(`pages.${mode}.description`)}
    >
      <RecoveryForm mode={mode} />
    </AuthLayout>
  );
}
