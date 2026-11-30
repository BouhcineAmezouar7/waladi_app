"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import type { z } from "zod";
import { schoolSchema } from "@/lib/validations/auth";
import { mockSubmit } from "@/lib/auth/mock-auth";
import { AuthButton } from "../shared/AuthButton";
import { AuthField } from "../shared/AuthField";
import { AuthNotice } from "../shared/AuthNotice";

export function SchoolRegisterForm() {
  const t = useTranslations("Auth");
  const schema = schoolSchema((key) => t(`validation.${key}`));
  type Values = z.infer<typeof schema>;
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { transportNeeded: false, accepted: false, message: "" },
  });
  const fields: Array<Array<keyof Values>> = [
    ["schoolName", "schoolType", "city"],
    ["representativeName", "workEmail", "phone"],
    ["studentCount"],
    ["accepted"],
  ];
  async function next() {
    if (await trigger(fields[step])) setStep((value) => Math.min(3, value + 1));
  }
  async function submit() {
    await mockSubmit();
    setDone(true);
  }
  if (done)
    return (
      <AuthNotice tone="success">{t("outcomes.school_submitted")}</AuthNotice>
    );
  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-6" noValidate>
      <ol
        className="grid grid-cols-4 gap-1 sm:gap-2"
        aria-label={t("stepProgress")}
      >
        {["institution", "representative", "needs", "review"].map(
          (key, index) => (
            <li
              key={key}
              className="relative text-center after:absolute after:start-[calc(50%+22px)] after:top-4 after:h-px after:w-[calc(100%-44px)] after:bg-[#e1d5c8] after:content-[''] last:after:hidden"
            >
              <span
                className={`relative z-10 mx-auto grid size-8 place-items-center rounded-full border text-xs font-black ${index <= step ? "border-brand-orange bg-brand-orange text-white" : "border-[#e1d5c8] bg-white text-[#806c5d]"}`}
              >
                {index < step ? <Check className="size-4" /> : index + 1}
              </span>
              <span className="mt-1.5 hidden text-[10px] font-bold text-[#786558] sm:block">
                {t(`steps.${key}`)}
              </span>
            </li>
          ),
        )}
      </ol>
      {step === 0 && (
        <div className="space-y-4">
          <AuthField
            label={t("fields.schoolName")}
            registration={register("schoolName")}
            error={errors.schoolName?.message}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <AuthField
              label={t("fields.schoolType")}
              registration={register("schoolType")}
              error={errors.schoolType?.message}
            />
            <AuthField
              label={t("fields.city")}
              registration={register("city")}
              error={errors.city?.message}
            />
          </div>
        </div>
      )}
      {step === 1 && (
        <div className="space-y-4">
          <AuthField
            label={t("fields.representativeName")}
            registration={register("representativeName")}
            error={errors.representativeName?.message}
          />
          <AuthField
            label={t("fields.workEmail")}
            type="email"
            registration={register("workEmail")}
            error={errors.workEmail?.message}
          />
          <AuthField
            label={t("fields.phone")}
            registration={register("phone")}
            error={errors.phone?.message}
          />
        </div>
      )}
      {step === 2 && (
        <div className="space-y-4">
          <AuthField
            label={t("fields.studentCount")}
            type="number"
            registration={register("studentCount")}
            error={errors.studentCount?.message}
          />
          <label className="flex cursor-pointer items-center gap-3 rounded-[18px] border border-[#dce8a9] bg-[#f5fadf] p-4 text-sm font-bold">
            <input
              type="checkbox"
              {...register("transportNeeded")}
              className="size-5 accent-brand-orange"
            />
            {t("fields.transportNeeded")}
          </label>
          <label className="block text-sm font-extrabold text-[#432c20]">
            {t("fields.message")}
            <textarea
              {...register("message")}
              rows={3}
              className="mt-2 w-full rounded-[18px] border-2 border-[#e3d7ca] bg-white p-4 font-semibold outline-none transition focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10"
            />
          </label>
        </div>
      )}
      {step === 3 && (
        <div className="space-y-4">
          <div className="rounded-[20px] border border-[#e6dacb] bg-[#fdfaf6] p-5 text-sm">
            <p className="font-rounded text-lg font-bold">
              {getValues("schoolName")}
            </p>
            <p className="mt-1 text-[#786558]">
              {getValues("city")} · {getValues("studentCount")} {t("students")}
            </p>
            <p className="mt-3 text-[#786558]">
              {getValues("representativeName")} · {getValues("workEmail")}
            </p>
          </div>
          <AuthNotice>{t("schoolReviewNotice")}</AuthNotice>
          <label className="flex cursor-pointer items-start gap-3 text-sm font-bold">
            <input
              type="checkbox"
              {...register("accepted")}
              className="mt-0.5 size-5 accent-brand-orange"
            />
            {t("acceptSchoolTerms")}
          </label>
          {errors.accepted && (
            <p className="text-xs font-bold text-[#b83322]">
              {errors.accepted.message}
            </p>
          )}
        </div>
      )}
      <div className="flex gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep((value) => value - 1)}
            className="min-h-14 flex-1 rounded-[18px] border-2 border-[#d9c9b8] bg-white font-black transition hover:border-brand-orange"
          >
            {t("back")}
          </button>
        )}
        {step < 3 ? (
          <button
            type="button"
            onClick={next}
            className="min-h-14 flex-1 rounded-[18px] bg-brand-orange font-black text-white shadow-[0_5px_0_#d95f00] transition hover:-translate-y-0.5"
          >
            {t("continue")}
          </button>
        ) : (
          <div className="flex-1">
            <AuthButton loading={isSubmitting}>
              {t("submitApplication")}
            </AuthButton>
          </div>
        )}
      </div>
    </form>
  );
}
