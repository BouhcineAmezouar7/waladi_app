"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionEyebrow } from "@/components/ui/SectionTypography";
import { cn } from "@/lib/cn";
import type { AuthRole } from "@/types/auth";
import { AuthHeader } from "./AuthHeader";

const tones: Record<AuthRole | "neutral", { stage: string; glow: string }> = {
  parent: { stage: "bg-[#f4f8df]", glow: "bg-[#dfeaa0]" },
  teacher: { stage: "bg-[#fff7df]", glow: "bg-[#ffe09a]" },
  student: { stage: "bg-[#f1f8dc]", glow: "bg-[#d9ed8b]" },
  school: { stage: "bg-[#f5eee8]", glow: "bg-[#ffd5b4]" },
  transport: { stage: "bg-[#fff7df]", glow: "bg-[#ffe09a]" },
  neutral: { stage: "bg-[#fff5e9]", glow: "bg-[#ffd7b4]" },
};

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  description: string;
  eyebrow: string;
  illustration: string;
  role?: AuthRole | "neutral";
  wide?: boolean;
}

export function AuthLayout({
  children,
  title,
  description,
  eyebrow,
  illustration,
  role = "neutral",
  wide = false,
}: AuthLayoutProps) {
  const t = useTranslations("Auth");
  const reduced = useReducedMotion();
  const tone = tones[role];

  return (
    <main className="relative min-h-dvh overflow-hidden bg-brand-cream text-brand-ink">
      <div
        aria-hidden="true"
        className="absolute -start-28 -top-32 size-80 rounded-full bg-brand-lime/55 blur-[1px] sm:size-96"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-36 -end-24 size-80 rounded-full bg-[#ffd27a]/65 sm:size-96"
      />
      <AuthHeader />

      <div className="relative z-10 mx-auto flex w-full max-w-[1540px] px-3 pb-5 sm:px-6 sm:pb-8 lg:px-10">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0 : 0.42,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={cn(
            "grid w-full overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_24px_70px_rgba(78,47,24,.10)] md:grid-cols-[minmax(0,.88fr)_minmax(0,1.12fr)] lg:rounded-[42px]",
            wide && "md:grid-cols-[minmax(0,.76fr)_minmax(0,1.24fr)]",
          )}
        >
          <aside
            className={cn(
              "relative hidden overflow-hidden md:block md:min-h-[560px] lg:min-h-[680px]",
              tone.stage,
            )}
          >
            <div
              aria-hidden="true"
              className={cn(
                "absolute left-1/2 top-1/2 h-[68%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-[46%] opacity-75 blur-[1px]",
                tone.glow,
              )}
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-16 -start-10 h-40 w-72 rotate-[-8deg] rounded-[50%] bg-white/65"
            />
            <div
              aria-hidden="true"
              className="absolute end-8 top-16 flex rotate-[-12deg] gap-2"
            >
              <span className="h-2.5 w-10 rounded-full bg-brand-orange" />
              <span className="mt-6 h-2.5 w-8 rotate-45 rounded-full bg-brand-orange" />
            </div>
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: reduced ? 0 : 0.5,
                delay: reduced ? 0 : 0.1,
              }}
              className="absolute inset-x-5 inset-y-7 lg:inset-x-8"
            >
              <Image
                src={illustration}
                alt=""
                fill
                priority
                sizes={
                  wide
                    ? "(min-width: 900px) 38vw, 0px"
                    : "(min-width: 900px) 44vw, 0px"
                }
                className="object-contain object-bottom p-3 lg:p-5"
              />
            </motion.div>
            <p className="absolute inset-x-7 bottom-4 text-center text-[10px] font-bold leading-relaxed text-[#6e5d51]/75">
              {t("demoNotice")}
            </p>
          </aside>

          <section className="flex items-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12 xl:px-16">
            <div
              className={cn(
                "mx-auto w-full",
                wide ? "max-w-[760px]" : "max-w-[610px]",
              )}
            >
              <div
                className={cn(
                  "relative mx-auto mb-5 h-32 w-44 overflow-hidden rounded-[42%] md:hidden",
                  tone.stage,
                )}
              >
                <Image
                  src={illustration}
                  alt=""
                  fill
                  priority
                  sizes="176px"
                  className="object-contain p-2"
                />
              </div>
              <SectionEyebrow className="mb-0 text-[#5b7518] uppercase rtl:tracking-normal">
                {eyebrow}
              </SectionEyebrow>
              <h1
                className={cn(
                  "mt-4 max-w-[16ch] font-rounded text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[.98] tracking-[-.045em] text-brand-ink rtl:tracking-normal",
                  wide && "max-w-[22ch] text-[clamp(2.15rem,4vw,3.5rem)]",
                )}
              >
                {title}
              </h1>
              <p className="mt-3 max-w-[58ch] text-[15px] font-semibold leading-relaxed text-[#79685d] sm:text-base">
                {description}
              </p>
              <div className="mt-7">{children}</div>
            </div>
          </section>
        </motion.div>
      </div>
    </main>
  );
}
