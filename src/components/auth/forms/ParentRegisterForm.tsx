"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import type { z } from "zod";
import { parentRegisterSchema } from "@/lib/validations/auth";
import { mockSubmit } from "@/lib/auth/mock-auth";
import { AuthButton } from "../shared/AuthButton";
import { AuthField } from "../shared/AuthField";
import { AuthNotice } from "../shared/AuthNotice";
import { PasswordField } from "../shared/PasswordField";

export function ParentRegisterForm() {
  const t = useTranslations("Auth");
  const schema = parentRegisterSchema((key) => t(`validation.${key}`));
  type Values = z.infer<typeof schema>;
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });
  const [done, setDone] = useState(false);
  async function submit() {
    await mockSubmit();
    setDone(true);
  }
  if (done)
    return (
      <AuthNotice tone="success">{t("outcomes.parent_created")}</AuthNotice>
    );
  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <AuthField
          label={t("fields.firstName")}
          registration={register("firstName")}
          error={errors.firstName?.message}
        />
        <AuthField
          label={t("fields.lastName")}
          registration={register("lastName")}
          error={errors.lastName?.message}
        />
      </div>
      <AuthField
        label={t("fields.email")}
        type="email"
        registration={register("email")}
        error={errors.email?.message}
      />
      <AuthField
        label={t("fields.phone")}
        type="tel"
        registration={register("phone")}
        error={errors.phone?.message}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <PasswordField
          label={t("fields.password")}
          registration={register("password")}
          error={errors.password?.message}
          autoComplete="new-password"
        />
        <PasswordField
          label={t("fields.confirmPassword")}
          registration={register("confirmPassword")}
          error={errors.confirmPassword?.message}
          autoComplete="new-password"
        />
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-sm font-bold text-[#68564a]">
        <input
          type="checkbox"
          {...register("accepted")}
          className="mt-0.5 size-5 rounded-md accent-brand-orange"
        />
        <span>
          {t("acceptTerms")}{" "}
          {errors.accepted && (
            <span className="block text-[#b83322]">
              {errors.accepted.message}
            </span>
          )}
        </span>
      </label>
      <AuthButton loading={isSubmitting}>{t("createParent")}</AuthButton>
    </form>
  );
}
