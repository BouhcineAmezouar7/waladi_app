import Image from "next/image";
import { BookOpen, CalendarCheck2, ClipboardCheck, Sparkles } from "lucide-react";
import { learningFeatures, subjects } from "@/data/landing";
import { RevealArticle, RevealDiv } from "@/components/ui/MotionElements";

const noteColors = ["bg-[#fff0df]", "bg-[#f5edfb]", "bg-[#ddecfb]", "bg-[#fff7cf]"];
const noteIcons = [ClipboardCheck, BookOpen, CalendarCheck2, Sparkles];

export function AcademicLearningTrail() {
  return (
    <div className="relative mt-10 min-h-[1520px] rounded-[42px] bg-[#fffaf0] px-4 py-6 shadow-[inset_0_0_0_1px_rgba(70,58,31,.06)] sm:min-h-[980px] sm:px-7 lg:min-h-[690px] lg:px-9 lg:py-9">
      <svg className="absolute inset-x-[12%] top-36 hidden h-44 w-[76%] text-brand-orange lg:block" viewBox="0 0 1000 180" fill="none" aria-hidden="true">
        <path d="M0 130C160 10 315 170 485 75S770 155 1000 25" stroke="currentColor" strokeWidth="4" strokeDasharray="12 13" strokeLinecap="round" />
      </svg>
      <RevealDiv className="absolute left-[-3%] top-16 z-10 h-[450px] w-[58%] sm:h-[540px] sm:w-[48%] lg:bottom-0 lg:top-auto lg:h-[620px] lg:w-[34%]" direction="left">
        <div className="absolute bottom-0 left-0 h-[82%] w-[96%] rounded-[48%_52%_43%_57%] bg-[#ffd45c]" />
        <Image src="/images/children/achievement-girl.png" alt="A smiling schoolgirl proudly holding colorful books" fill className="z-10 object-contain object-bottom" sizes="(max-width: 1024px) 55vw, 440px" />
      </RevealDiv>
      <div className="absolute right-2 top-8 z-20 h-36 w-36 rotate-6 sm:right-8 sm:h-48 sm:w-48 lg:right-12">
        <Image src="/images/services/achievement-cluster.png" alt="Trophy, books, graduation cap, and star" fill className="object-contain" sizes="200px" />
      </div>
      <div className="absolute left-[8%] right-[4%] top-[510px] z-20 grid gap-3 sm:left-[43%] sm:top-40 sm:grid-cols-3 lg:left-[30%] lg:right-[18%]">
        {subjects.map((subject, index) => (
          <RevealArticle key={subject.name} delay={index * .1} className="relative rounded-[24px_24px_8px_24px] border border-[#eadfce] bg-white px-4 py-3 shadow-[0_12px_28px_rgba(78,54,21,.09)] sm:odd:-translate-y-5">
            <span className="text-[10px] font-black tracking-[.12em] text-brand-muted">SUBJECT {index + 1}</span>
            <div className="mt-1 flex items-end justify-between gap-2"><strong className="font-rounded text-sm sm:text-base">{subject.name}</strong><b className="font-display text-2xl text-brand-orange sm:text-3xl">{subject.score}%</b></div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#ede4d8]"><i className="block h-full rounded-full" style={{ width: `${subject.score}%`, background: subject.color }} /></div>
          </RevealArticle>
        ))}
      </div>
      <div className="absolute bottom-6 right-4 z-30 grid w-[92%] gap-3 sm:right-7 sm:w-[62%] sm:grid-cols-2 lg:right-9 lg:w-[64%] lg:grid-cols-4">
        {learningFeatures.map((feature, index) => {
          const Icon = noteIcons[index];
          return (
            <RevealArticle key={feature.title} delay={index * .08} className={`relative min-h-[154px] rounded-[8px_22px_22px_22px] p-4 shadow-[0_15px_32px_rgba(66,47,23,.10)] ${noteColors[index]} ${index % 2 ? "rotate-1" : "-rotate-1"}`}>
              <span className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 bg-white/65" aria-hidden="true" />
              <Icon size={22} className="text-brand-orange" />
              <h3 className="mt-3 font-rounded text-base font-bold">{feature.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-brand-muted">{feature.text}</p>
              {feature.planned && <small className="mt-2 inline-block rounded-full bg-white/70 px-2 py-1 text-[9px] font-black tracking-wider text-[#80612b]">PLANNED</small>}
            </RevealArticle>
          );
        })}
      </div>
      <div className="absolute bottom-[44%] left-[8%] z-20 hidden -rotate-6 rounded-[22px_22px_22px_6px] bg-white p-4 shadow-[0_14px_30px_rgba(58,44,21,.12)] sm:block lg:bottom-8 lg:left-[25%]">
        <small className="font-black tracking-wider text-brand-muted">TEACHER NOTE</small><p className="mt-1 max-w-[190px] font-rounded text-sm font-bold">“Wonderful curiosity in science this week.”</p>
      </div>
    </div>
  );
}
