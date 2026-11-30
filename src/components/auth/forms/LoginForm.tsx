"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import type { z } from "zod";
import { Link } from "@/i18n/navigation";
import { loginSchema } from "@/lib/validations/auth";
import { mockAuthenticate } from "@/lib/auth/mock-auth";
import type { AuthRole, MockAuthOutcome } from "@/types/auth";
import { AuthButton } from "../shared/AuthButton";
import { AuthField } from "../shared/AuthField";
import { AuthNotice } from "../shared/AuthNotice";
import { PasswordField } from "../shared/PasswordField";

export function LoginForm({ role }: { role: AuthRole }) {
  const t = useTranslations("Auth");
  const schema = loginSchema((key) => t(`validation.${key}`));
  type Values = z.infer<typeof schema>;
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { identifier: "", password: "", remember: false },
  });
  const [outcome, setOutcome] = useState<MockAuthOutcome | null>(null);
  async function submit(values: Values) {
    setOutcome((await mockAuthenticate(values.identifier)).outcome);
  }
  const identifierLabel =
    role === "student"
      ? t("fields.username")
      : role === "transport"
        ? t("fields.emailOrId")
        : t("fields.email");
  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-5">
      {outcome && (
        <AuthNotice tone={outcome === "success" ? "success" : "error"}>
          {t(`outcomes.${outcome}`)}
        </AuthNotice>
      )}
      <AuthField
        label={identifierLabel}
        registration={register("identifier")}
        error={errors.identifier?.message}
        autoComplete="username"
        placeholder={role === "student" ? "yassine24" : "name@example.ma"}
      />
      <PasswordField
        label={t("fields.password")}
        registration={register("password")}
        error={errors.password?.message}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-bold">
        <label className="flex cursor-pointer items-center gap-2.5">
          <input
            type="checkbox"
            {...register("remember")}
            className="size-5 rounded-md accent-brand-orange"
          />
          {t("remember")}
        </label>
        <Link
          href="/auth/forgot-password"
          className="text-[#d65b00] underline decoration-[#ff7900]/35 underline-offset-4 hover:decoration-[#ff7900]"
        >
          {t("forgotPassword")}
        </Link>
      </div>
      <AuthButton loading={isSubmitting}>{t("login")}</AuthButton>
      <p className="rounded-xl bg-[#faf5ee] px-3 py-2 text-center text-[11px] font-semibold leading-relaxed text-[#8a786c]">
        {t("testHint")}
      </p>
    </form>
  );
}
