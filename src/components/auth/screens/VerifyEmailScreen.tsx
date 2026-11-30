"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { authIllustrations } from "@/data/auth";
import { AuthLayout } from "../shared/AuthLayout";

export function VerifyEmailScreen() {
  const t = useTranslations("Auth");
  const [resent, setResent] = useState(false);

  return (
    <AuthLayout
      illustration={authIllustrations.verify}
      eyebrow={t("status")}
      title={t("statusPages.verify.title")}
      description={t("statusPages.verify.description")}
    >
      <div className="text-center">
        <Image
          src={authIllustrations.verify}
          alt=""
          width={170}
          height={120}
          className="mx-auto h-28 w-auto object-contain lg:hidden"
        />
        <p className="text-sm font-semibold text-[#786558]">
          {t("statusPages.verify.detail")}
        </p>
        <button
          type="button"
          disabled={resent}
          className="mt-5 min-h-13 rounded-[18px] bg-brand-orange px-7 font-black text-white shadow-[0_4px_0_#d95f00] disabled:cursor-default disabled:opacity-75"
          onClick={() => setResent(true)}
        >
          {t(resent ? "resent" : "resend")}
        </button>
      </div>
    </AuthLayout>
  );
}
