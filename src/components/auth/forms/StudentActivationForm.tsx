"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import type { z } from "zod";
import { activationSchema } from "@/lib/validations/auth";
import { mockSubmit } from "@/lib/auth/mock-auth";
import { AuthButton } from "../shared/AuthButton";
import { AuthField } from "../shared/AuthField";
import { AuthNotice } from "../shared/AuthNotice";
import { PasswordField } from "../shared/PasswordField";

export function StudentActivationForm() {
  const t = useTranslations("Auth"); const schema = activationSchema((key) => t(`validation.${key}`)); type Values = z.infer<typeof schema>;
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema) });
  const [done, setDone] = useState(false);
  if (done) return <AuthNotice tone="success">{t("outcomes.activated")}</AuthNotice>;
  return <form onSubmit={handleSubmit(async () => { await mockSubmit(); setDone(true); })} noValidate className="space-y-4">
    <AuthField label={t("fields.username")} registration={register("username")} error={errors.username?.message} />
    <AuthField label={t("fields.accessCode")} registration={register("accessCode")} error={errors.accessCode?.message} hint={t("accessCodeHint")} />
    <PasswordField label={t("fields.password")} registration={register("password")} error={errors.password?.message} autoComplete="new-password" />
    <PasswordField label={t("fields.confirmPassword")} registration={register("confirmPassword")} error={errors.confirmPassword?.message} autoComplete="new-password" />
    <AuthButton loading={isSubmitting}>{t("activate")}</AuthButton>
  </form>;
}
