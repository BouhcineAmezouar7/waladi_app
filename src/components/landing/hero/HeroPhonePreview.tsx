"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Bell,
  BusFront,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  ChevronRight,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useFormatter } from "next-intl";
import { WladiWordmark } from "@/components/ui/WladiWordmark";

function PreviewMap() {
  const reduced = useReducedMotion();
  return (
    <div className="relative my-[.45em] h-[7.3em] shrink-0 overflow-hidden rounded-[.9em] bg-[#eaf1ce]">
      <svg
        className="size-full"
        viewBox="0 0 280 110"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M-10 35Q44 46 93 20T190 32T290 40M40 -10Q28 36 53 66T66 120M154 -10Q175 38 154 80T159 120M250 -10Q226 34 248 80T257 120M-10 94Q64 59 130 91T290 87"
          stroke="#fffdf4"
          strokeWidth="10"
        />
        <path
          d="M48 83C85 40 106 94 151 62S210 49 231 32"
          stroke="#66a128"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="3 5"
        />
        <circle cx="48" cy="83" r="4" fill="#ff7900" />
      </svg>
      <MapPin className="absolute left-[13%] top-[48%] size-[1.8em] fill-[#ff7900] text-white" />
      <motion.div
        initial={reduced ? false : { x: -18, y: 8, rotate: -8 }}
        animate={{ x: 0, y: 0, rotate: -8 }}
        transition={{
          duration: reduced ? 0 : 1.3,
          delay: reduced ? 0 : 0.8,
          ease: "easeOut",
        }}
        className="absolute right-[12%] top-[20%] grid size-[2.3em] place-items-center rounded-[.65em] border border-white bg-[#ffd43a] text-[#58401a] shadow-sm"
      >
        <BusFront className="size-[1.5em]" strokeWidth={2.3} />
      </motion.div>
    </div>
  );
}

const children = [
  {
    name: "Yassine",
    grade: "Grade 4",
    color: "bg-[#d9ed83]",
    shirt: "#528540",
    hair: "#492f20",
  },
  {
    name: "Salma",
    grade: "Grade 1",
    color: "bg-[#ffe29b]",
    shirt: "#f39665",
    hair: "#38241d",
  },
];

function ChildAvatar({ shirt, hair, color }: (typeof children)[number]) {
  return (
    <span
      className={`grid size-[2.65em] shrink-0 place-items-center overflow-hidden rounded-full ${color}`}
    >
      <svg viewBox="0 0 44 44" className="size-full" fill="none">
        <path d="M5 44c0-13 8-20 17-20s17 7 17 20" fill={shirt} />
        <path d="M13 17c-4-8 0-14 9-14s13 6 9 15v9H13Z" fill={hair} />
        <ellipse cx="22" cy="19" rx="10" ry="12" fill="#eeb58a" />
        <path d="M11 13Q12 3 22 4T33 14Q24 15 19 9Q15 14 11 13" fill={hair} />
        <circle cx="18" cy="19" r="1" fill="#34241b" />
        <circle cx="26" cy="19" r="1" fill="#34241b" />
        <path
          d="M19 24q3 3 6 0"
          stroke="#9f5340"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

// This is a decorative product preview, not a live child-location display.
// Keep the hero preview local: its layout and content are specific to this composition.
export function HeroPhonePreview() {
  const t = useTranslations("Hero.phone");
  const common = useTranslations("Common");
  const format = useFormatter();
  return (
    <div
      aria-hidden="true"
      className="aspect-[.55] w-full rounded-[2.5em] border-[.35em] border-[#252423] bg-[#252423] p-[.25em] shadow-[0_16px_30px_#4c331d26] outline-[.2em] outline-white"
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[1.95em] bg-[#fff9ef] px-[.85em] pt-[1.15em] pb-[.7em] text-[#281a13]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[.28em] h-[.32em] w-[3.5em] -translate-x-1/2 rounded-full bg-[#252423]"
        />
        <div className="mb-[.75em] flex items-center justify-between">
          <div className="flex items-center gap-[.25em] font-rounded text-[1.25em] font-bold">
            <Image
              src="/logo/logo-icon.svg"
              alt=""
              width={27}
              height={25}
              className="h-[1.2em] w-[1.3em] object-contain"
            />
            <WladiWordmark />
          </div>
          <span className="relative grid size-[2.05em] place-items-center rounded-full bg-white shadow-sm">
            <Bell className="size-[1.1em]" />
            <i className="absolute right-[.35em] top-[.25em] size-[.4em] rounded-full bg-[#ff7900]" />
          </span>
        </div>
        <div className="mb-[.7em] leading-[1.15]">
          <p className="text-[1.05em] font-semibold">{t("greeting")}</p>
          <b className="text-[1.42em] font-extrabold">
            {t("userName")} <span>👋</span>
          </b>
        </div>
        <div className="flex shrink-0 items-center gap-[.5em] rounded-[1em] bg-white p-[.65em] shadow-[0_4px_12px_#4c331d0c]">
          <span className="grid size-[2.8em] shrink-0 place-items-center rounded-[.75em] bg-[#ffdf63] text-[#684918]">
            <BusFront className="size-[1.9em]" />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <b className="block text-[.87em]">{t("schoolBus")}</b>
            <span className="text-[.77em]">
              {t("eta")} <b className="text-[1.35em]">{t("minutes")}</b>
            </span>
          </div>
          <span className="whitespace-nowrap rounded-full bg-[#e6f4bf] px-[.6em] py-[.4em] text-[.6em] font-extrabold text-[#467400]">
            {t("onTheWay")}
          </span>
        </div>
        <PreviewMap />
        <b className="my-[.3em] text-[.95em] font-extrabold">{t("myChildren")}</b>
        <div className="space-y-[.42em]">
          {children.map((child) => (
            <div
              key={child.name}
              className="flex items-center gap-[.6em] rounded-[.85em] bg-white px-[.6em] py-[.4em] shadow-[0_3px_9px_#4c331d0a]"
            >
              <ChildAvatar {...child} />
              <div className="flex-1 leading-tight">
                <b className="block text-[.9em]">{child.name === "Yassine" ? t("child1") : t("child2")}</b>
                <span className="text-[.72em] text-[#62574f]">
                  {child.name === "Yassine" ? t("grade4") : t("grade1")}
                </span>
              </div>
              <ChevronRight className="size-[1.1em] text-[#62574f] rtl:rotate-180" />
            </div>
          ))}
        </div>
        <div className="mt-[.5em] grid grid-cols-2 gap-[.45em]">
          <div className="flex items-center gap-[.35em] rounded-[.8em] bg-white p-[.5em]">
            <ChartNoAxesColumnIncreasing className="size-[1.5em] shrink-0 text-[#72a915]" />
            <div className="leading-tight">
              <span className="block text-[.62em] font-bold">
                {t("academicProgress")}
              </span>
              <b className="text-[1.25em] text-[#468409]"><bdi>{format.number(0.85, { style: "percent", maximumFractionDigits: 0 })}</bdi></b>
            </div>
          </div>
          <div className="flex items-center gap-[.35em] rounded-[.8em] bg-white p-[.5em]">
            <CalendarDays className="size-[1.5em] shrink-0 text-[#168cce]" />
            <div className="leading-tight">
              <span className="block text-[.62em] font-bold">{t("attendance")}</span>
              <b className="text-[1.25em] text-[#1675a5]"><bdi>{format.number(0.97, { style: "percent", maximumFractionDigits: 0 })}</bdi></b>
            </div>
          </div>
        </div>
        <p className="mt-auto pt-[.45em] text-center text-[.6em] font-semibold text-[#736454]">
          {common("illustrativePreview")}
        </p>
      </div>
    </div>
  );
}
