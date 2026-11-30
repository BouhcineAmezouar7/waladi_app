"use client";

import { LogIn, UserRoundPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import { AuthTrigger } from "../modal/AuthTrigger";

export function AuthActions({ stacked = false, className }: { stacked?: boolean; className?: string }) {
  const t = useTranslations("Auth");
  return (
    <div className={cn("flex items-center gap-2.5", stacked && "grid grid-cols-2", className)}>
      <AuthTrigger intent="login" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#dccdbc] bg-white px-4 text-sm font-black transition hover:-translate-y-0.5 hover:border-[#ff7900] focus-visible:outline-2 focus-visible:outline-[#ff7900]"><LogIn className="size-4" />{t("login")}</AuthTrigger>
      <AuthTrigger intent="register" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#df5d00] px-4 text-sm font-black text-white shadow-[0_5px_0_#f3d5aa] transition hover:-translate-y-0.5 hover:bg-[#c95000] focus-visible:outline-2 focus-visible:outline-[#ff7900]"><UserRoundPlus className="size-4" />{t("register")}</AuthTrigger>
    </div>
  );
}
