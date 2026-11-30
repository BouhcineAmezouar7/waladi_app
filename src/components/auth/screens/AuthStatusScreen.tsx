import {
  ArrowRight,
  CircleCheck,
  Clock3,
  LockKeyhole,
  MailCheck,
  ShieldAlert,
  TriangleAlert,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { authIllustrations } from "@/data/auth";
import { Link } from "@/i18n/navigation";
import { AuthLayout } from "../shared/AuthLayout";

const statusIcons = {
  verify: MailCheck,
  success: CircleCheck,
  pending: Clock3,
  error: TriangleAlert,
  denied: ShieldAlert,
  suspended: LockKeyhole,
};

type StatusKind = keyof typeof statusIcons;

export function AuthStatusScreen({
  kind,
  school = false,
}: {
  kind: StatusKind;
  school?: boolean;
}) {
  const t = useTranslations("Auth");
  const Icon = statusIcons[kind];
  const illustration =
    kind === "verify" || kind === "success"
      ? authIllustrations.verify
      : school
        ? authIllustrations.school
        : authIllustrations.reset;

  return (
    <AuthLayout
      role={school ? "school" : "neutral"}
      illustration={illustration}
      eyebrow={t("status")}
      title={t(`statusPages.${kind}.title`)}
      description={t(`statusPages.${kind}.description`)}
    >
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-[22px] bg-[#fff0c4] text-[#c95700]">
          <Icon className="size-8" />
        </span>
        <p className="mt-4 text-sm font-semibold leading-relaxed text-[#786558]">
          {t(`statusPages.${kind}.detail`)}
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-13 items-center justify-center gap-2 rounded-[18px] bg-brand-orange px-7 font-black text-white shadow-[0_4px_0_#d95f00]"
        >
          {t("backHome")}
          <ArrowRight className="size-4 rtl:rotate-180" />
        </Link>
      </div>
    </AuthLayout>
  );
}
