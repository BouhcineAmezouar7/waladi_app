"use client";

import {
  ArrowRight,
  Play,
  School,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { AppButton } from "@/components/ui/AppButton";
import { AuthTrigger } from "@/components/auth/shared/AuthTrigger";
import { HeroVisual } from "./HeroVisual";
import {
  DoodleRays,
  PlayfulHeroWave,
} from "@/components/illustrations/HeroDoodles";

const benefitStyles = [
  {
    icon: ShieldCheck,
    color: "text-[#568400]",
    bg: "bg-[#ebf5c8]",
  },
  {
    icon: UsersRound,
    color: "text-[#b56c00]",
    bg: "bg-[#fff0c4]",
  },
  {
    icon: School,
    color: "text-[#c95700]",
    bg: "bg-[#fce6d7]",
  },
];

export function HeroSection() {
  const t = useTranslations("Hero");
  const benefitLabels = t.raw("benefits") as string[];
  const reduced = useReducedMotion();
  const group: Variants = {
    hidden: {},
    shown: { transition: { staggerChildren: reduced ? 0 : 0.11 } },
  };
  const item: Variants = {
    hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 22 },
    shown: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate w-full overflow-hidden bg-[#fbf7f0] text-[#281a13]"
    >
      <div className="relative z-10 grid w-full items-center gap-6 px-5 pt-10 pb-14 sm:px-9 sm:pt-14 sm:pb-20 lg:grid-cols-[minmax(0,.98fr)_minmax(0,1.02fr)] lg:gap-3 lg:px-[5.5vw] lg:pt-9 lg:pb-24 2xl:gap-12 2xl:px-[6vw]">
        <motion.div
          variants={group}
          initial={reduced ? false : "hidden"}
          animate="shown"
          className="relative z-20 min-w-0 max-lg:mx-auto max-lg:max-w-3xl sm:max-lg:text-center"
        >
          <motion.div
            variants={item}
            className="relative mb-7 inline-flex -rotate-2 items-center gap-2 rounded-xl border border-[#e6e9b3] bg-[#f3f6d8] px-4 py-2 text-[11px] font-extrabold tracking-[.11em] text-[#52651c] sm:text-xs"
          >
            {t("eyebrow")}
            <DoodleRays className="absolute -top-4 -end-8 size-9 rotate-[95deg] text-[#ff7900]" />
          </motion.div>

          <motion.h1
            id="hero-title"
            variants={item}
            className="relative m-0 font-display text-[clamp(2.55rem,9.4vw,4.3rem)] font-extrabold leading-[1.04] tracking-[-.052em] sm:text-[clamp(3.5rem,7.4vw,5rem)] lg:text-[clamp(2.7rem,4.65vw,5.7rem)] 2xl:leading-[1.01]"
          >
            <DoodleRays className="absolute -start-12 -top-7 hidden size-12 -rotate-12 text-[#b1cf25] xl:block" />
            {t("titleStart")}
            <br className="hidden min-[1280px]:block" /> {t("titleMiddle")}{" "}
            <span className="relative inline-block whitespace-nowrap text-[#e96600]">
              {t("titleAccent")}
              <motion.svg
                viewBox="0 0 300 22"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 start-0 h-3 w-full overflow-visible text-[#b9d72d] sm:-bottom-3 sm:h-4"
              >
                <motion.path
                  d="M4 15 Q77 2 149 10 T296 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    delay: reduced ? 0 : 0.85,
                    duration: reduced ? 0 : 0.65,
                  }}
                />
              </motion.svg>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-[35rem] text-base leading-[1.6] text-[#62574f] sm:mx-auto sm:mt-9 sm:text-xl lg:mx-0 lg:text-[clamp(1rem,1.45vw,1.35rem)]"
          >
            {t("description")}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col items-stretch gap-3 min-[480px]:flex-row min-[480px]:flex-wrap sm:max-lg:justify-center"
          >
            <AuthTrigger intent="register" className="group inline-flex min-h-[58px] items-center justify-center gap-3 rounded-full bg-[#df5d00] px-6 text-[15px] font-extrabold text-white shadow-[0_9px_0_#f3d5aa] transition hover:-translate-y-0.5 hover:bg-[#c95000] hover:shadow-[0_5px_0_#f3d5aa] active:translate-y-1 focus-visible:outline-2 focus-visible:outline-[#ff7900] motion-reduce:transform-none sm:text-base">
              {t("primaryCta")}{" "}
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 motion-reduce:transform-none" />
            </AuthTrigger>
            <AppButton
              secondary
              href="#features"
              className="group min-h-[58px] gap-3 border-[#d8c8b9] px-5 text-[15px] font-extrabold hover:bg-white sm:text-base"
            >
              <span className="grid size-7 place-items-center rounded-full bg-[#fce6d7] text-[#b54c00]">
                <Play size={12} fill="currentColor" />
              </span>
              {t("secondaryCta")}
            </AppButton>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap gap-x-5 gap-y-3 sm:max-lg:justify-center xl:gap-x-6"
          >
            {benefitStyles.map(({ icon: Icon, color, bg }, index) => (
              <div key={benefitLabels[index]} className="flex items-center gap-2">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-[12px] ${bg} ${color}`}
                >
                  <Icon
                    className="size-[19px]"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                </span>
                <span className="max-w-[120px] text-start text-xs font-extrabold leading-snug xl:text-[13px]">
                  {benefitLabels[index]}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
        <HeroVisual />
      </div>
      <PlayfulHeroWave />
    </section>
  );
}
