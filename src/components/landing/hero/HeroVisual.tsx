"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Heart, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DoodleRays,
  FlightDoodle,
  HeroSkyline,
} from "@/components/illustrations/HeroDoodles";
import { FloatingArtwork } from "@/components/ui/FloatingArtwork";
import { HeroPhonePreview } from "./HeroPhonePreview";

const decorations = [
  {
    name: "star",
    position: "left-[35%] top-[1%] w-[12%]",
    rotate: -13,
    delay: 0.35,
  },
  {
    name: "backpack",
    position: "right-[1%] top-[2%] w-[17%]",
    rotate: 12,
    delay: 0.48,
  },
  {
    name: "book",
    position: "right-[-1%] bottom-[16%] w-[16%]",
    rotate: -9,
    delay: 0.62,
  },
  {
    name: "pencil",
    position: "bottom-[5%] left-[2%] w-[12%]",
    rotate: -20,
    delay: 0.75,
  },
];

export function HeroVisual() {
  const t = useTranslations("Hero");
  const reduced = useReducedMotion();
  return (
    <div className="relative isolate mx-auto aspect-[1.08] w-full min-w-0 [container-type:inline-size] sm:max-lg:w-[86%] lg:mx-0 lg:w-full">
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-[5%] bottom-[8%] top-[15%] -rotate-6 bg-[#c6e13e] [border-radius:55%_45%_43%_57%/48%_57%_43%_52%]"
        initial={reduced ? false : { opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduced ? 0 : 0.8 }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[5%] left-[12%] h-[64%] w-[74%] rotate-6 bg-[#e5f2a4] [border-radius:61%_39%_49%_51%/52%_54%_46%_48%]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 540"
        className="pointer-events-none absolute inset-0 size-full text-white/80"
      >
        <motion.path
          d="M75 245C4 90 200 47 376 96S588 328 498 432 221 516 121 408"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="3 9"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reduced ? 0 : 0.8,
            delay: reduced ? 0 : 0.35,
          }}
        />
      </svg>
      <HeroSkyline className="pointer-events-none absolute bottom-[3%] right-0 z-[1] h-[27%] w-[37%] opacity-60" />
      <FlightDoodle className="pointer-events-none absolute left-[0%] top-[1%] z-[2] w-[29%]" />
      <motion.div
        className="absolute bottom-[7%] left-[0%] z-[3] h-[81%] w-[61%]"
        initial={reduced ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduced ? 0 : 0.75,
          delay: reduced ? 0 : 0.12,
          ease: "easeOut",
        }}
      >
        <FloatingArtwork
          className="relative size-full"
          distance={5}
          duration={5.2}
        >
          <Image
            src="/images/hero/mother-child.png"
            alt={t("familyPhotoAlt")}
            fill
            priority
            sizes="(min-width: 1024px) 32vw, 60vw"
            className="object-contain object-bottom"
          />
        </FloatingArtwork>
      </motion.div>
      <motion.div
        className="absolute right-[10%] top-[8%] z-[5] w-[43%] origin-bottom [font-size:1.88cqw]"
        initial={reduced ? false : { opacity: 0, x: 26, y: 20, rotate: 14 }}
        animate={{ opacity: 1, x: 0, y: 0, rotate: 5 }}
        transition={
          reduced
            ? { duration: 0 }
            : { type: "spring", stiffness: 105, damping: 19, delay: 0.25 }
        }
      >
        <FloatingArtwork
          className="relative"
          delay={0.45}
          distance={6}
          duration={4.8}
          rotate={0.8}
        >
          <HeroPhonePreview />
        </FloatingArtwork>
      </motion.div>
      {decorations.map(({ name, position, rotate, delay }) => (
        <motion.div
          key={name}
          aria-hidden="true"
          className={`pointer-events-none absolute z-[6] aspect-square ${position}`}
          initial={
            reduced ? false : { opacity: 0, scale: 0.6, rotate: rotate - 10 }
          }
          animate={{ opacity: 1, scale: 1, rotate }}
          transition={{
            duration: reduced ? 0 : 0.55,
            delay: reduced ? 0 : delay,
            ease: "backOut",
          }}
        >
          <motion.div
            className="relative size-full"
            animate={
              reduced
                ? { y: 0, rotate: 0 }
                : { y: [0, -8, 0], rotate: [0, 4, 0] }
            }
            transition={{
              duration: 4.2,
              repeat: reduced ? 0 : Infinity,
              delay: reduced ? 0 : delay + 0.55,
              ease: "easeInOut",
            }}
          >
            <Image
              src={`/images/decorations/${name}.png`}
              alt=""
              fill
              sizes="(min-width: 1024px) 10vw, 17vw"
              className="object-contain drop-shadow-[0_5px_4px_#71471b20]"
            />
          </motion.div>
        </motion.div>
      ))}
      <DoodleRays className="pointer-events-none absolute left-[7%] top-[24%] z-[4] w-[9%] text-[#ff7900]" />
      <Heart
        aria-hidden="true"
        className="absolute left-[4%] top-[50%] z-[4] h-auto w-[5%] -rotate-12 fill-[#ffb671] text-[#ffb671]"
      />
      <Sparkles
        aria-hidden="true"
        className="absolute bottom-[9%] right-[1%] z-[6] h-auto w-[6%] text-[#668615]"
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[3%] left-[23%] z-[7] flex max-w-[56%] items-center gap-[1.5cqw] rounded-[2.5cqw] border-2 border-white bg-[#fffdf8] px-[2cqw] py-[1.5cqw] text-brand-ink shadow-[0_8px_24px_#49301b20] [font-size:2.1cqw]"
        initial={reduced ? false : { opacity: 0, y: 16, rotate: -9 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={
          reduced
            ? { duration: 0 }
            : { type: "spring", stiffness: 140, damping: 15, delay: 1 }
        }
      >
        <span className="grid size-[5cqw] shrink-0 place-items-center rounded-full bg-[#deefac] text-[#507a00]">
          <Check className="size-[3cqw]" strokeWidth={3} />
        </span>
        <span className="leading-tight">
          <b className="block">{t("boardingConfirmed")}</b>
          <small className="text-[.8em] text-brand-muted">
            {t("justNow")}
          </small>
        </span>
      </motion.div>
    </div>
  );
}
