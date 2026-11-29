"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useFormatter, useTranslations } from "next-intl";
import {
  BookOpen,
  CalendarCheck2,
  ClipboardCheck,
  Sparkles,
  Star,
} from "lucide-react";
import type { LearningFeature, SubjectProgress } from "@/types/landing";
import { FloatingArtwork } from "@/components/ui/FloatingArtwork";

const featureStyles = [
  { icon: ClipboardCheck, color: "bg-[#ffe5aa] text-[#855511]" },
  { icon: BookOpen, color: "bg-[#e9edc4] text-[#4b6618]" },
  { icon: CalendarCheck2, color: "bg-[#d5eafa] text-[#285e82]" },
  { icon: Sparkles, color: "bg-[#ede0f8] text-[#69468c]" },
];

function AchievementPortrait() {
  const t = useTranslations("Academic");
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0 : 0.65, ease: "easeOut" }}
      className="relative isolate mx-auto aspect-[1.08] w-full max-w-[670px] min-w-0 lg:mx-0 lg:max-w-none"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-[3%] left-[8%] h-[79%] w-[84%] -rotate-6 rounded-[48%_52%_40%_60%/52%_40%_60%_48%] bg-[#ffdb73]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[8%] left-[12%] h-[61%] w-[74%] rotate-6 rounded-[58%_42%_55%_45%] bg-[#ffe9a8]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 300 210"
        className="absolute left-[2%] top-[10%] w-[96%] text-[#f9fff7]"
      >
        <path
          d="M7 162C35 25 123 14 198 31S281 113 292 144"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="2 8"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute bottom-[4%] left-[12%] z-10 h-[92%] w-[69%]">
        <FloatingArtwork className="relative size-full" distance={5} duration={5}>
          <Image
            src="/images/academic/achievement-girl.png"
            alt={t("photoAlt")}
            fill
            sizes="(min-width: 1024px) 33vw, 70vw"
            className="object-contain object-bottom"
          />
        </FloatingArtwork>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute right-[1%] top-[1%] z-20 aspect-square w-[32%]"
        initial={reduced ? false : { opacity: 0, scale: 0.8, rotate: -5 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 6 }}
        viewport={{ once: true }}
        transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : 0.15 }}
      >
        <FloatingArtwork className="relative size-full" delay={.45} duration={4.4}>
          <Image
            src="/images/services/achievement-cluster.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 15vw, 32vw"
            className="object-contain drop-shadow-[0_8px_9px_#62461420]"
          />
        </FloatingArtwork>
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute left-[2%] top-[17%] z-20 w-[9%] text-[#e87822]"
        initial={false}
        whileInView={
          reduced ? { rotate: -12 } : { rotate: [-12, 8, -12], y: [0, -7, 0] }
        }
        viewport={{ once: true }}
        transition={{ duration: reduced ? 0 : 1.7, repeat: reduced ? 0 : 1 }}
      >
        <Star className="h-auto w-full fill-[#ffab34]" strokeWidth={1.5} />
      </motion.div>
      <svg
        aria-hidden="true"
        viewBox="0 0 50 50"
        className="absolute bottom-[23%] right-[2%] z-20 w-[10%] text-[#d66a20]"
      >
        <path
          d="M6 39 20 26M24 40 31 16M39 43 45 33"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute bottom-[2%] right-[2%] z-20 max-w-[52%] rotate-3 rounded-full border-2 border-white bg-[#fefbf0] px-3 py-2 text-center font-rounded text-xs font-bold text-[#6a551d] shadow-[0_4px_12px_#62461418] sm:px-5 sm:py-3 sm:text-base">
        {t("celebration")} <span aria-hidden="true">✦</span>
      </div>
    </motion.div>
  );
}

function ProgressNotebook() {
  const t = useTranslations("Academic");
  const format = useFormatter();
  const subjects = t.raw("subjects") as SubjectProgress[];
  const reduced = useReducedMotion();
  return (
    <div className="min-w-0">
      <div className="relative rounded-[24px_32px_32px_24px] border border-[#e4dccc] bg-[#fffdf7] p-5 shadow-[0_6px_0_#d5e3e9] sm:p-7 xl:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 left-6 flex gap-3"
        >
          {[0, 1, 2].map((ring) => (
            <span
              key={ring}
              className="h-6 w-3 rounded-full border-[3px] border-[#9ab1bf] bg-[#e9f3fb]"
            />
          ))}
        </div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-black tracking-[.13em] text-[#58758a]">
              {t("notebook")}
            </p>
            <h3 className="mt-2 font-rounded text-2xl font-bold tracking-tight sm:text-3xl">
              {t("progress")}
            </h3>
          </div>
          <span className="rounded-full bg-[#e6f0c9] px-3 py-1.5 text-[11px] font-bold text-[#49641c]">
            {t("examplePreview")}
          </span>
        </div>
        <div className="mt-5 divide-y divide-[#e9e2d6]">
          {subjects.map((subject, index) => (
            <div
              key={subject.name}
              className="py-3 first:pt-0 last:pb-0 sm:py-4"
            >
              <div className="mb-2 flex items-baseline justify-between gap-3">
                <span className="font-bold text-brand-ink">{subject.name}</span>
                <b className="font-rounded text-xl text-[#355c70]">
                  <bdi>{format.number(subject.score / 100, { style: "percent", maximumFractionDigits: 0 })}</bdi>
                </b>
              </div>
              <div
                className="h-2.5 overflow-hidden rounded-full bg-[#ebe7dd]"
                aria-hidden="true"
              >
                <motion.div
                  className="h-full origin-left rounded-full"
                  style={{
                    width: `${Math.max(0, Math.min(100, subject.score))}%`,
                    backgroundColor: subject.color,
                  }}
                  initial={reduced ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduced ? 0 : 0.75,
                    delay: reduced ? 0 : Math.min(index * 0.1, 0.3),
                    ease: "easeOut",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-start gap-3 border-t border-dashed border-[#d8cebd] pt-5">
          <span
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#ffedbd] text-[#925819]"
            aria-hidden="true"
          >
            <Star size={20} fill="#ffd25c" />
          </span>
          <div>
            <p className="text-[10px] font-black tracking-wider text-[#786246]">
              {t("teacherNoteLabel")}
            </p>
            <p className="mt-1 font-rounded text-sm font-bold leading-relaxed sm:text-base">
              {t("teacherNote")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LearningFeatures() {
  const t = useTranslations("Academic");
  const learningFeatures = t.raw("features") as LearningFeature[];
  return (
    <div className="mt-9 grid gap-x-7 gap-y-5 border-t border-[#b7d2e1] pt-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:pt-8">
      {learningFeatures.map((feature, index) => {
        const theme = featureStyles[index % featureStyles.length];
        const Icon = theme.icon;
        return (
          <article
            key={feature.title}
            className="flex min-w-0 items-start gap-3"
          >
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-[14px] border border-white/80 ${theme.color}`}
              aria-hidden="true"
            >
              <Icon size={22} strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <h3 className="font-rounded text-lg font-bold leading-tight">
                {feature.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#435b69]">
                {feature.text}
              </p>
              {feature.planned && (
                <span className="mt-2 inline-block rounded-full border border-[#d8c8a4] bg-[#fff7df] px-2.5 py-1 text-[10px] font-black tracking-wide text-[#795c25]">
                  {t("planned")}
                </span>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function AcademicLearningTrail() {
  return (
    <div>
      <div className="grid min-w-0 items-center gap-7 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:gap-12 xl:gap-20">
        <div className="lg:order-2">
          <AchievementPortrait />
        </div>
        <div className="lg:order-1">
          <ProgressNotebook />
        </div>
      </div>
      <LearningFeatures />
    </div>
  );
}
