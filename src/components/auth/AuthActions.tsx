"use client";

import { LogIn, UserRoundPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import type { AuthIntent } from "./AuthRoleModal";
import { cn } from "@/lib/cn";

interface AuthActionsProps {
  onSelect: (intent: AuthIntent) => void;
  stacked?: boolean;
  className?: string;
}

export function AuthActions({ onSelect, stacked = false, className }: AuthActionsProps) {
  const t = useTranslations("Auth");

  return (
    <div className={cn("flex items-center gap-2.5", stacked && "grid grid-cols-2", className)}>
      <button
        type="button"
        onClick={() => onSelect("login")}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#dccdbc] bg-white px-4 text-sm font-black text-brand-ink transition-[transform,border-color,background-color] hover:-translate-y-0.5 hover:border-brand-orange hover:bg-[#fffaf4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange motion-reduce:transform-none xl:px-5"
      >
        <LogIn className="size-4 rtl:rotate-180" aria-hidden="true" />
        {t("login")}
      </button>
      <button
        type="button"
        onClick={() => onSelect("register")}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#df5d00] px-4 text-sm font-black text-white shadow-[0_5px_0_#f3d5aa] transition-[transform,background-color,box-shadow] hover:-translate-y-0.5 hover:bg-[#c95000] hover:shadow-[0_3px_0_#f3d5aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange motion-reduce:transform-none xl:px-5"
      >
        <UserRoundPlus className="size-4" aria-hidden="true" />
        {t("register")}
      </button>
    </div>
  );
}
