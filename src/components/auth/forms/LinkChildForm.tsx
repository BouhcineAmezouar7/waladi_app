"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import type { z } from "zod";
import { linkChildSchema } from "@/lib/validations/auth";
import { mockSubmit } from "@/lib/auth/mock-auth";
import { AuthButton } from "../shared/AuthButton";
import { AuthField } from "../shared/AuthField";
import { AuthNotice } from "../shared/AuthNotice";

export function LinkChildForm() {
  const t = useTranslations("Auth"); const schema = linkChildSchema((key) => t(`validation.${key}`)); type Values = z.infer<typeof schema>;
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema) }); const [done, setDone] = useState(false);
  if (done) return <AuthNotice tone="success">{t("outcomes.link_pending")}</AuthNotice>;
  return <form onSubmit={handleSubmit(async () => { await mockSubmit(); setDone(true); })} className="space-y-4"><AuthField label={t("fields.childCode")} registration={register("code")} error={errors.code?.message} /><label className="block text-sm font-extrabold">{t("fields.relationship")}<select {...register("relationship")} className="mt-2 min-h-13 w-full rounded-2xl border border-[#dfd2c2] bg-white px-4 outline-none focus:border-[#ff7900]"><option value="">—</option><option value="parent">{t("relationships.parent")}</option><option value="guardian">{t("relationships.guardian")}</option></select>{errors.relationship && <span className="mt-1 block text-xs font-bold text-[#b83322]">{errors.relationship.message}</span>}</label><AuthButton loading={isSubmitting}>{t("connectChild")}</AuthButton></form>;
}
