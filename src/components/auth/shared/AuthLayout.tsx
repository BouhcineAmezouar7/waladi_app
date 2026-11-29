"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { AuthRole } from "@/types/auth";
import { AuthHeader } from "./AuthHeader";

const tones: Record<AuthRole | "neutral", { stage: string; chip: string }> = {
  parent: { stage: "bg-[#d5effc]", chip: "bg-[#d5effc] text-[#176583]" },
  teacher: { stage: "bg-[#fff0c4]", chip: "bg-[#fff0c4] text-[#8d5500]" },
  student: { stage: "bg-[#eaf6c5]", chip: "bg-[#eaf6c5] text-[#4d6d17]" },
  school: { stage: "bg-[#e6eed0]", chip: "bg-[#e6eed0] text-[#385326]" },
  transport: { stage: "bg-[#fff0c4]", chip: "bg-[#fff0c4] text-[#8d5500]" },
  neutral: { stage: "bg-[#fce6d7]", chip: "bg-[#fce6d7] text-[#934622]" },
};

interface AuthLayoutProps { children: React.ReactNode; title: string; description: string; eyebrow: string; illustration: string; role?: AuthRole | "neutral"; wide?: boolean }

export function AuthLayout({ children, title, description, eyebrow, illustration, role = "neutral", wide }: AuthLayoutProps) {
  const t = useTranslations("Auth");
  const reduced = useReducedMotion();
  const tone = tones[role];
  return (
    <main className="min-h-dvh bg-[#fbf7f0] text-[#281a13]">
      <AuthHeader />
      <div className={cn("mx-auto grid min-h-[calc(100dvh-76px)] w-full items-stretch px-4 pb-4 sm:px-6 lg:grid-cols-[minmax(440px,.92fr)_minmax(480px,1.08fr)] lg:gap-5 lg:px-8", wide && "lg:grid-cols-[minmax(520px,1.05fr)_minmax(440px,.95fr)]")}>
        <motion.section initial={reduced ? false : { opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} className="flex items-center justify-center py-8 lg:py-12">
          <div className={cn("w-full", wide ? "max-w-[660px]" : "max-w-[520px]")}>
            <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-black text-[#745f50] hover:text-[#c95700]"><ArrowLeft className="size-4 rtl:rotate-180" />{t("backHome")}</Link>
            <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-black uppercase tracking-[.12em] rtl:tracking-normal", tone.chip)}><Sparkles className="size-3.5" />{eyebrow}</span>
            <h1 className="mt-4 font-display text-[clamp(2.35rem,6vw,4.35rem)] font-extrabold leading-[.98] tracking-[-.055em] rtl:tracking-normal">{title}</h1>
            <p className="mt-4 max-w-xl text-base font-semibold leading-relaxed text-[#6c5b50]">{description}</p>
            <div className="mt-7">{children}</div>
          </div>
        </motion.section>
        <motion.aside initial={reduced ? false : { opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} className={cn("relative hidden min-h-[650px] overflow-hidden rounded-[44px] lg:block", tone.stage)}>
          <div aria-hidden="true" className="absolute -end-16 -top-14 size-56 rounded-full border-[34px] border-white/45" />
          <div aria-hidden="true" className="absolute -start-10 bottom-10 h-32 w-72 rotate-[-8deg] rounded-[50%] bg-white/45" />
          <motion.div animate={reduced ? undefined : { y: [0, -10, 0], rotate: [0, 1, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-5">
            <Image src={illustration} alt="" fill priority sizes="55vw" className="object-contain p-5" />
          </motion.div>
          <p className="absolute inset-x-8 bottom-7 rounded-2xl bg-white/75 px-4 py-3 text-center text-xs font-extrabold text-[#5e4d42] backdrop-blur-sm">{t("demoNotice")}</p>
        </motion.aside>
      </div>
    </main>
  );
}
