"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { FloatingArtwork } from "@/components/ui/FloatingArtwork";
import { journeyCoordinates } from "./journey-data";

export function JourneyScene({ step }: { step: number }) {
  const t = useTranslations("Transportation");
  const reduced = useReducedMotion();
  const current = journeyCoordinates[step] ?? journeyCoordinates[0];
  return (
    <div className="relative isolate overflow-hidden rounded-[30px] bg-[#dceca1] px-3 pt-4 sm:rounded-[40px] sm:px-5 sm:pt-5">
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-16 -z-10 size-48 rounded-full bg-[#ffe08a] sm:size-64"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-12 -left-16 -z-10 h-48 w-72 rotate-12 rounded-full bg-[#bfd76a]"
      />
      <div className="relative flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="rounded-full bg-white/95 px-3 py-2 text-[11px] font-black text-[#486914] sm:text-xs">
          {step === 3 ? t("journeyHome") : t("morningAdventure")}
        </span>
        <span className="text-[10px] font-bold text-[#385719] sm:text-xs">
          {t("illustrativeRoute")}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="relative aspect-[1.9] w-full sm:aspect-[2.2]"
      >
        <motion.div
          className="absolute inset-0"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : 0.6 }}
        >
          <FloatingArtwork className="relative size-full" duration={5} distance={5}>
            <Image
              src="/images/services/school-route.png"
              alt=""
              fill
              sizes="(min-width:1024px) 48vw, 90vw"
              className="object-contain drop-shadow-[0_8px_12px_#526b2120]"
            />
          </FloatingArtwork>
        </motion.div>
        <motion.svg
          viewBox="0 0 64 64"
          className="absolute left-[4%] top-[10%] w-[8%] text-[#ee9327]"
          animate={
            reduced ? { rotate: 0 } : { rotate: [-8, 8, -8], y: [0, -4, 0] }
          }
          transition={{ duration: reduced ? 0 : 2.3, repeat: reduced ? 0 : 1 }}
        >
          <path
            d="M32 4l5 20 20 8-20 6-5 21-7-21L5 32l20-8Z"
            fill="currentColor"
          />
          <circle cx="28" cy="29" r="2" fill="#563416" />
          <circle cx="37" cy="29" r="2" fill="#563416" />
          <path
            d="M28 36q5 5 10 0"
            fill="none"
            stroke="#563416"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.svg>
      </div>
      <div className="relative rounded-t-[24px] bg-[#fffdf4] px-3 pb-3 pt-3 sm:px-5">
        <div
          className="relative aspect-[4] w-full min-h-[76px]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 400 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
          >
            <path
              d="M64 65 C112 65 145 42 196 42 S286 55 336 55"
              fill="none"
              stroke="#e4e9c8"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <motion.path
              d="M64 65 C112 65 145 42 196 42 S286 55 336 55"
              fill="none"
              stroke="#719a30"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="3 6"
              animate={
                reduced
                  ? { strokeDashoffset: 0 }
                  : { strokeDashoffset: step === 3 ? 18 : -18 }
              }
              transition={{ duration: reduced ? 0 : 0.6 }}
            />
            {journeyCoordinates.map((stop, i) => (
              <circle
                key={i}
                cx={stop.x * 4}
                cy={stop.y}
                r="5"
                fill={
                  step === 3
                    ? i === 0
                      ? "#7da52a"
                      : "#fff"
                    : i <= step
                      ? "#7da52a"
                      : "#fff"
                }
                stroke="#7da52a"
                strokeWidth="2"
              />
            ))}
          </svg>
          <motion.div
            initial={false}
            animate={{ left: `${current.x}%`, top: `${current.y}%` }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 78, damping: 17 }
            }
            className="absolute z-10 w-[20%] max-w-[112px] -translate-x-1/2 -translate-y-[85%]"
          >
            <FloatingArtwork className="relative aspect-[1.4] w-full" delay={.35} duration={4.4} distance={5}>
              <Image
                src="/images/services/school-bus.png"
                alt=""
                fill
                sizes="112px"
                className="object-contain drop-shadow-[0_4px_3px_#32230a29]"
              />
            </FloatingArtwork>
          </motion.div>
        </div>
        <div className="grid grid-cols-3 text-center text-[10px] font-extrabold text-[#596843] sm:text-xs">
          <span>{t("pickup")}</span>
          <span>{t("road")}</span>
          <span>{t("school")}</span>
        </div>
      </div>
    </div>
  );
}
