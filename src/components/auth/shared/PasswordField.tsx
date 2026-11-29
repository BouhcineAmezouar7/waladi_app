"use client";

import { useState } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { useTranslations } from "next-intl";
import { AuthField } from "./AuthField";

export function PasswordField({ label, registration, error, autoComplete = "current-password" }: { label: string; registration: UseFormRegisterReturn; error?: string; autoComplete?: string }) {
  const [visible, setVisible] = useState(false);
  const t = useTranslations("Auth");
  return <div className="relative"><AuthField label={label} registration={registration} error={error} type={visible ? "text" : "password"} autoComplete={autoComplete} className="pe-12" /><button type="button" onClick={() => setVisible((value) => !value)} aria-label={visible ? t("hidePassword") : t("showPassword")} className="absolute end-3 top-[42px] grid size-9 place-items-center rounded-xl text-[#735e50] hover:bg-[#fff0df] focus-visible:outline-2 focus-visible:outline-[#ff7900]">{visible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}</button></div>;
}
