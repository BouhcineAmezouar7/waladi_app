import { useTranslations } from "next-intl";
import { authIllustrations } from "@/data/auth";
import type { InvitationState } from "@/types/auth";
import { InvitationForm } from "../forms/InvitationForm";
import { AuthLayout } from "../shared/AuthLayout";

export function InvitationScreen({ state }: { state?: InvitationState }) {
  const t = useTranslations("Auth");

  return (
    <AuthLayout
      role="neutral"
      illustration={authIllustrations.invitation}
      eyebrow={t("invitation")}
      title={t("pages.invitation.title")}
      description={t("pages.invitation.description")}
    >
      <InvitationForm state={state} />
    </AuthLayout>
  );
}
