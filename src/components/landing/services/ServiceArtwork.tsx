import Image from "next/image";
import { Bell, Check, Heart, MapPin, Star } from "lucide-react";
import type { ServiceArtType } from "@/types/landing";
import { FloatingArtwork } from "@/components/ui/FloatingArtwork";
import { useTranslations } from "next-intl";

const imageMotion =
  "object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.045]";

function BusArtwork() {
  const t = useTranslations("Services.art");
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative my-2 h-[265px] sm:h-[300px]"
    >
      <div className="absolute inset-x-[10%] inset-y-[12%] -rotate-6 rounded-[48%_52%_62%_38%/47%_43%_57%_53%] bg-[#d5e88b]" />
      <svg
        viewBox="0 0 500 250"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full text-white/85"
      >
        <path
          d="M12 207C77 105 155 235 232 160S380 66 480 105"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="3 12"
        />
      </svg>
      <FloatingArtwork
        className="absolute inset-x-[3%] inset-y-0"
        duration={4.8}
      >
        <Image
          src="/images/features/school-day-island.png"
          alt=""
          fill
          sizes="(min-width:1280px) 48vw, (min-width:768px) 44vw, 90vw"
          className={imageMotion}
        />
      </FloatingArtwork>
      <div className="absolute bottom-5 left-0 flex -rotate-3 items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-[0_7px_20px_#57701818] sm:left-3">
        <span className="grid size-8 place-items-center rounded-xl bg-[#e9f3c5] text-[#557600]">
          <MapPin size={17} />
        </span>
        <div className="text-[10px] leading-tight text-brand-ink">
          <span className="block text-[#766b59]">{t("schoolBus")}</span>
          <b className="text-xs">{t("arriving")}</b>
        </div>
      </div>
      <div className="absolute right-2 top-4 rotate-12 text-[#e75d00] sm:right-8">
        <Star size={25} fill="#ffb82b" strokeWidth={1.6} />
      </div>
    </div>
  );
}

function FamilyArtwork() {
  const t = useTranslations("Services.art");
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative my-2 h-[265px] sm:h-[300px]"
    >
      <div className="absolute bottom-3 left-[8%] h-[85%] w-[68%] -rotate-6 rounded-[56%_44%_39%_61%/53%_50%_50%_47%] bg-[#ffd77a]" />
      <FloatingArtwork
        className="absolute bottom-0 left-0 top-0 w-[70%]"
        delay={0.25}
        duration={4.6}
      >
        <Image
          src="/images/generated/services-siblings.png"
          alt=""
          fill
          sizes="(min-width:768px) 34vw, 65vw"
          className={`${imageMotion} object-bottom`}
        />
      </FloatingArtwork>
      <div className="absolute right-0 top-[29%] w-[47%] max-w-[205px] rotate-3 space-y-2 rounded-[20px] bg-white/95 p-3 shadow-[0_12px_30px_#78510b20]">
        <p className="text-[10px] font-black text-brand-ink">{t("myChildren")}</p>
        {[
          [t("child1").charAt(0), t("child1"), t("atSchool"), "bg-[#dff0a2]"],
          [t("child2").charAt(0), t("child2"), t("onBus"), "bg-[#ffe0a3]"],
        ].map(([initial, name, status, color]) => (
          <div
            key={name}
            className="flex items-center gap-2 rounded-xl bg-[#faf7ef] p-2"
          >
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-black text-brand-ink ${color}`}
            >
              {initial}
            </span>
            <div className="min-w-0 text-[9px] leading-tight text-brand-ink">
              <b className="block truncate text-[11px]">{name}</b>
              <span>{status}</span>
            </div>
          </div>
        ))}
      </div>
      <Heart
        className="absolute right-[8%] top-[8%] size-9 rotate-12 text-[#f28b75]"
        fill="#f28b75"
        strokeWidth={0}
      />
      <span className="absolute left-2 top-5 -rotate-12 text-3xl text-[#e75d00]">
        ✦
      </span>
    </div>
  );
}

function AcademicArtwork() {
  const t = useTranslations("Services.art");
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative my-3 h-[185px] sm:h-[205px]"
    >
      <div className="absolute inset-x-[12%] inset-y-[10%] rotate-6 rounded-[49%_51%_63%_37%] bg-[#b9e0f5]" />
      <FloatingArtwork
        className="absolute inset-0 right-[14%]"
        delay={0.5}
        duration={4.4}
      >
        <Image
          src="/images/features/learning-cluster.png"
          alt=""
          fill
          sizes="(min-width:1280px) 25vw, (min-width:768px) 40vw, 80vw"
          className={imageMotion}
        />
      </FloatingArtwork>
      <div className="absolute right-0 top-3 rotate-6 rounded-2xl bg-white p-3 shadow-[0_8px_20px_#37748b1a]">
        <div className="flex items-center gap-1 text-[10px] font-bold text-[#405a66]">
          <Star size={12} fill="#ffb62d" stroke="#d88900" /> {t("maths")}
        </div>
        <div className="mt-1 text-2xl font-black text-[#086b8c]">
          17<span className="text-xs">/20</span>
        </div>
      </div>
      <span className="absolute bottom-1 right-6 text-3xl text-[#e99c00]">
        ✧
      </span>
    </div>
  );
}

function ChatArtwork() {
  const t = useTranslations("Services.art");
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative my-3 h-[185px] sm:h-[205px]"
    >
      <div className="absolute inset-x-[13%] inset-y-[8%] -rotate-12 rounded-[42%_58%_49%_51%] bg-[#ffcdab]" />
      <FloatingArtwork
        className="absolute left-[7%] top-[15%] flex -rotate-6 items-center gap-2 rounded-[22px_22px_22px_5px] bg-white px-4 py-3 text-brand-ink shadow-[0_9px_20px_#96471818] motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"
        delay={0.7}
        distance={5}
        duration={4.3}
        rotate={0.8}
      >
        <span className="grid size-9 place-items-center rounded-full bg-[#ffe3bb] text-lg font-black">
          {t("teacher").charAt(0)}
        </span>
        <div className="text-xs">
          <span className="block text-[9px] text-[#76665c]">{t("teacher")}</span>
          <b>{t("greatWork")}</b>
        </div>
      </FloatingArtwork>
      <FloatingArtwork
        className="absolute bottom-[19%] right-[5%] rotate-6 rounded-[22px_22px_5px_22px] bg-[#e96800] px-5 py-3 text-sm font-bold text-white shadow-[0_9px_20px_#96471818] motion-safe:transition-transform motion-safe:group-hover:translate-y-1"
        delay={1}
        distance={5}
        duration={4.5}
        rotate={-0.8}
      >
        {t("thankYou")} <span>♡</span>
      </FloatingArtwork>
      <div className="absolute right-0 top-0 grid size-12 rotate-12 place-items-center rounded-2xl bg-[#ffbd46] text-[#8b4200]">
        <Bell size={24} fill="#fff0c4" />
      </div>
      <div className="absolute bottom-1 left-[14%] flex gap-1.5 text-[#e96800]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-current" />
        ))}
      </div>
    </div>
  );
}

function BookArtwork() {
  const t = useTranslations("Services.art");
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative my-3 h-[185px] sm:h-[205px]"
    >
      <div className="absolute inset-x-[15%] inset-y-[12%] rotate-12 rounded-[48%_52%_38%_62%] bg-[#dcd0f3]" />
      <FloatingArtwork
        className="absolute inset-y-0 left-[3%] w-[82%] -rotate-3"
        delay={0.85}
        duration={4.7}
      >
        <Image
          src="/images/generated/homework-kit.png"
          alt=""
          fill
          sizes="(min-width:768px) 28vw, 75vw"
          className={imageMotion}
        />
      </FloatingArtwork>
      <div className="absolute bottom-3 right-0 flex rotate-3 items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-bold text-brand-ink shadow-[0_8px_20px_#49356818]">
        <span className="grid size-6 place-items-center rounded-full bg-[#e5f2be] text-[#547500]">
          <Check size={15} strokeWidth={3} />
        </span>
        {t("homeworkDone")}
      </div>
      <span className="absolute left-0 top-3 text-3xl text-[#8e6ac4]">✦</span>
    </div>
  );
}

export function ServiceArtwork({ art }: { art: ServiceArtType }) {
  switch (art) {
    case "bus":
      return <BusArtwork />;
    case "family":
      return <FamilyArtwork />;
    case "chart":
      return <AcademicArtwork />;
    case "chat":
      return <ChatArtwork />;
    case "book":
      return <BookArtwork />;
  }
}
