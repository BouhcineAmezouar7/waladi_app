"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import type { z } from "zod";
import { emailSchema, resetSchema } from "@/lib/validations/auth";
import { mockSubmit } from "@/lib/auth/mock-auth";
import { AuthButton } from "../shared/AuthButton";
import { AuthField } from "../shared/AuthField";
import { AuthNotice } from "../shared/AuthNotice";
import { PasswordField } from "../shared/PasswordField";

export function RecoveryForm({ mode }: { mode: "forgot" | "reset" }) {
  const t = useTranslations("Auth"); const [done, setDone] = useState(false); const message = (key: "required" | "email" | "password" | "match" | "terms" | "code") => t(`validation.${key}`);
  const forgot = emailSchema(message); const reset = resetSchema(message);
  type Forgot = z.infer<typeof forgot>; type Reset = z.infer<typeof reset>;
  const emailForm = useForm<Forgot>({ resolver: zodResolver(forgot) }); const passwordForm = useForm<Reset>({ resolver: zodResolver(reset) });
  if (done) return <AuthNotice tone="success">{t(mode === "forgot" ? "outcomes.recovery_sent" : "outcomes.password_reset")}</AuthNotice>;
  if (mode === "forgot") return <form onSubmit={emailForm.handleSubmit(async () => { await mockSubmit(); setDone(true); })} className="space-y-5"><AuthField label={t("fields.email")} type="email" registration={emailForm.register("email")} error={emailForm.formState.errors.email?.message} /><AuthButton loading={emailForm.formState.isSubmitting}>{t("sendRecovery")}</AuthButton></form>;
  return <form onSubmit={passwordForm.handleSubmit(async () => { await mockSubmit(); setDone(true); })} className="space-y-5"><PasswordField label={t("fields.password")} registration={passwordForm.register("password")} error={passwordForm.formState.errors.password?.message} autoComplete="new-password" /><PasswordField label={t("fields.confirmPassword")} registration={passwordForm.register("confirmPassword")} error={passwordForm.formState.errors.confirmPassword?.message} autoComplete="new-password" /><AuthButton loading={passwordForm.formState.isSubmitting}>{t("resetPassword")}</AuthButton></form>;
}
