import Image from "next/image";
import { BellRing, CalendarDays, MessageCircleMore } from "lucide-react";
import { useTranslations } from "next-intl";
import type { CommunicationItem, FamilyChild } from "@/types/landing";
import { Avatar } from "@/components/ui/Avatar";
import { FloatingArtwork } from "@/components/ui/FloatingArtwork";
import { RevealArticle, RevealDiv } from "@/components/ui/MotionElements";

const messageIcons = [MessageCircleMore, CalendarDays, BellRing];
const paperStyles = [
  "bg-[#f5edfb] -rotate-2 xl:ml-8",
  "bg-[#fff0df] rotate-2 xl:ml-32",
  "bg-[#eff7d3] -rotate-1 xl:ml-16",
];

export function FamilyConstellation() {
  const t = useTranslations("Family");
  const familyChildren = t.raw("children") as FamilyChild[];
  const communicationItems = t.raw("messages") as CommunicationItem[];
  return (
    <div className="relative min-h-[920px] min-[390px]:min-h-[820px] sm:min-h-[780px] xl:min-h-[760px]">
      <svg
        className="absolute left-[35%] top-8 hidden h-[360px] w-[62%] text-brand-orange/70 sm:block"
        viewBox="0 0 600 360"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M45 30C80 130 205 30 250 125S430 115 520 32M250 125C255 205 175 245 235 330M250 125C360 190 400 270 485 320"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute left-0 top-24 h-[520px] w-[78%] rounded-[46%_54%_58%_42%_/_39%_43%_57%_61%] bg-[#cce83c] sm:top-28 sm:h-[570px] sm:w-[56%] xl:top-32 xl:w-[52%]" />
      <RevealDiv
        className="absolute left-[-5%] top-24 z-10 h-[520px] w-[72%] sm:top-20 sm:h-[620px] sm:w-[55%] xl:left-[-3%] xl:w-[50%]"
        direction="left"
      >
        <FloatingArtwork
          className="relative size-full"
          duration={5.2}
          distance={5}
        >
          <Image
            src="/images/family/siblings.png"
            alt={t("photoAlt")}
            fill
            className="object-contain object-bottom"
            sizes="(max-width: 640px) 70vw, 520px"
          />
        </FloatingArtwork>
      </RevealDiv>
      <span className="absolute start-[7%] top-20 z-20 -rotate-12 font-rounded text-lg font-black text-brand-orange sm:start-[4%]">
        {t("together")}
      </span>
      <div className="absolute right-0 top-0 z-20 flex w-[70%] flex-wrap justify-end gap-2 sm:w-[66%] sm:gap-3 xl:w-[62%]">
        {familyChildren.map((child, index) => (
          <RevealDiv
            key={child.name}
            delay={index * 0.08}
            className={`flex items-center gap-2 rounded-full border border-[#eadfd2] bg-white p-2 pr-4 shadow-[0_12px_30px_rgba(73,47,22,.10)] ${index === 1 ? "mt-12" : ""}`}
          >
            <Avatar name={child.name} color={child.color} />
            <span>
              <strong className="block font-rounded text-sm">
                {child.name}
              </strong>
              <small className="text-[10px] font-bold text-brand-muted">
                {child.grade}
              </small>
            </span>
          </RevealDiv>
        ))}
      </div>
      <div className="absolute bottom-0 right-0 z-30 grid w-[88%] gap-3 sm:w-[58%] xl:w-[55%]">
        {communicationItems.map((item, index) => {
          const Icon = messageIcons[index];
          return (
            <RevealArticle
              key={item.title}
              delay={0.08 * index}
              className={`relative rounded-[8px_24px_24px_24px] border border-white/70 p-4 shadow-[0_18px_38px_rgba(71,44,35,.12)] sm:p-5 ${paperStyles[index]}`}
            >
              <span
                className="absolute -top-2 left-8 h-4 w-14 -rotate-3 bg-[#d4ed60]/80"
                aria-hidden="true"
              />
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/80 text-brand-orange">
                  <Icon size={20} />
                </span>
                <div>
                  <small className="font-black tracking-[.11em] text-brand-muted">
                    {item.label}
                  </small>
                  <h3 className="mt-1 font-rounded text-base font-bold sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-brand-muted sm:text-sm">
                    {item.text}
                  </p>
                </div>
              </div>
            </RevealArticle>
          );
        })}
      </div>
    </div>
  );
}
