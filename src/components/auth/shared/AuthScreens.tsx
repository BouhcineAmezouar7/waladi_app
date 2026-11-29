"use client";

import Image from "next/image";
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
import { Link } from "@/i18n/navigation";
import { authIllustrations } from "@/data/auth";
import type { AuthRole, InvitationState } from "@/types/auth";
import { AuthLayout } from "./AuthLayout";
import { InvitationForm } from "../forms/InvitationForm";
import { LinkChildForm } from "../forms/LinkChildForm";
import { LoginForm } from "../forms/LoginForm";
import { ParentRegisterForm } from "../forms/ParentRegisterForm";
import { RecoveryForm } from "../forms/RecoveryForm";
import { SchoolRegisterForm } from "../forms/SchoolRegisterForm";
import { StudentActivationForm } from "../forms/StudentActivationForm";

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
      <p className="mt-5 text-center text-sm font-bold text-[#796659]">
        {role === "parent" ? (
          <Link
            href="/auth/parent/register"
            className="text-[#c95700] hover:underline"
          >
            {t("createParent")}
          </Link>
        ) : role === "student" ? (
          <Link
            href="/auth/student/activate"
            className="text-[#c95700] hover:underline"
          >
            {t("activate")}
          </Link>
        ) : (
          t("invitationOnly")
        )}
      </p>
    </AuthLayout>
  );
}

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

const statusIcons = {
  verify: MailCheck,
  success: CircleCheck,
  pending: Clock3,
  error: TriangleAlert,
  denied: ShieldAlert,
  suspended: LockKeyhole,
};
export type StatusKind = keyof typeof statusIcons;
export function AuthStatusScreen({
  kind,
  school = false,
}: {
  kind: StatusKind;
  school?: boolean;
}) {
  const t = useTranslations("Auth");
  const Icon = statusIcons[kind];
  const art =
    kind === "verify" || kind === "success"
      ? authIllustrations.verify
      : school
        ? authIllustrations.school
        : authIllustrations.reset;
  return (
    <AuthLayout
      role={school ? "school" : "neutral"}
      illustration={art}
      eyebrow={t("status")}
      title={t(`statusPages.${kind}.title`)}
      description={t(`statusPages.${kind}.description`)}
    >
      <div className="rounded-[28px] border border-[#e6dacb] bg-white p-6 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-[22px] bg-[#fff0c4] text-[#c95700]">
          <Icon className="size-8" />
        </span>
        <p className="mt-4 text-sm font-semibold leading-relaxed text-[#786558]">
          {t(`statusPages.${kind}.detail`)}
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#df5d00] px-6 font-black text-white"
        >
          {t("backHome")}
          <ArrowRight className="size-4 rtl:rotate-180" />
        </Link>
      </div>
    </AuthLayout>
  );
}

export function VerifyEmailScreen() {
  const t = useTranslations("Auth");
  return (
    <AuthLayout
      illustration={authIllustrations.verify}
      eyebrow={t("status")}
      title={t("statusPages.verify.title")}
      description={t("statusPages.verify.description")}
    >
      <div className="rounded-[28px] bg-white p-6 text-center">
        <Image
          src={authIllustrations.verify}
          alt=""
          width={170}
          height={120}
          className="mx-auto h-28 w-auto object-contain lg:hidden"
        />
        <p className="text-sm font-semibold text-[#786558]">
          {t("statusPages.verify.detail")}
        </p>
        <button
          type="button"
          className="mt-5 min-h-12 rounded-full bg-[#df5d00] px-6 font-black text-white"
          onClick={(event) => {
            const button = event.currentTarget;
            button.textContent = t("resent");
            button.disabled = true;
          }}
        >
          {t("resend")}
        </button>
      </div>
    </AuthLayout>
  );
}
