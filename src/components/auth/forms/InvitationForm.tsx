"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import type { z } from "zod";
import type { InvitationState } from "@/types/auth";
import { invitationSchema } from "@/lib/validations/auth";
import { mockSubmit } from "@/lib/auth/mock-auth";
import { AuthButton } from "../shared/AuthButton";
import { AuthField } from "../shared/AuthField";
import { AuthNotice } from "../shared/AuthNotice";
import { PasswordField } from "../shared/PasswordField";

export function InvitationForm({ state = "valid" }: { state?: InvitationState }) {
  const t = useTranslations("Auth"); const schema = invitationSchema((key) => t(`validation.${key}`)); type Values = z.infer<typeof schema>; const [done, setDone] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { email: "invitee@atlas-school.ma" } });
  if (state !== "valid") return <AuthNotice tone="error">{t(`invitationStates.${state}`)}</AuthNotice>;
  if (done) return <AuthNotice tone="success">{t("outcomes.invitation_accepted")}</AuthNotice>;
  return <form onSubmit={handleSubmit(async () => { await mockSubmit(); setDone(true); })} className="space-y-4"><AuthNotice>{t("invitedBy", { school: "Atlas Academy" })}</AuthNotice><AuthField label={t("fields.fullName")} registration={register("fullName")} error={errors.fullName?.message} /><AuthField label={t("fields.email")} type="email" registration={register("email")} error={errors.email?.message} readOnly className="bg-[#f4eee6]" /><PasswordField label={t("fields.password")} registration={register("password")} error={errors.password?.message} autoComplete="new-password" /><PasswordField label={t("fields.confirmPassword")} registration={register("confirmPassword")} error={errors.confirmPassword?.message} autoComplete="new-password" /><AuthButton loading={isSubmitting}>{t("acceptInvitation")}</AuthButton></form>;
}
