"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useTranslations } from "next-intl";
import type { UseFormRegisterReturn } from "react-hook-form";
import { AuthField } from "./AuthField";

interface PasswordFieldProps { label: string; registration: UseFormRegisterReturn; error?: string; autoComplete?: string }

export function PasswordField({ label, registration, error, autoComplete = "current-password" }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const t = useTranslations("Auth");
  return (
    <div className="relative">
      <AuthField label={label} registration={registration} error={error} type={visible ? "text" : "password"} autoComplete={autoComplete} icon={LockKeyhole} className="pe-13" />
      <button type="button" onClick={() => setVisible((value) => !value)} aria-label={visible ? t("hidePassword") : t("showPassword")} className="absolute end-2.5 top-[36px] grid size-10 place-items-center rounded-xl text-[#735e50] transition hover:bg-[#fff0df] focus-visible:outline-2 focus-visible:outline-brand-orange sm:top-[38px]">
        {visible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
      </button>
    </div>
  );
}
