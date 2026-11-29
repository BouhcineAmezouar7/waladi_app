import Image from "next/image";
import { BusFront, MessageCircleMore } from "lucide-react";
import { attendanceBars } from "@/data/landing";
import { RevealDiv } from "@/components/ui/MotionElements";

export function SchoolOperationsCollage() {
  return (
    <div className="relative min-h-[670px] sm:min-h-[620px] xl:min-h-[650px]">
      <div className="absolute bottom-5 left-0 h-[70%] w-[70%] rounded-[48%_52%_55%_45%] bg-[#f3c979]/15" />
      <RevealDiv className="absolute bottom-0 right-[-8%] z-20 h-[570px] w-[62%] sm:right-[-2%] sm:w-[54%] xl:right-[-6%]" direction="right">
        <Image src="/images/school/teacher.png" alt="A friendly Moroccan school administrator holding a tablet" fill className="object-contain object-bottom" sizes="480px" />
      </RevealDiv>
      <RevealDiv className="absolute left-0 top-6 z-10 w-[62%] -rotate-2 rounded-[8px_28px_28px_28px] bg-[#fff8e8] p-5 text-brand-ink shadow-[0_22px_55px_rgba(0,0,0,.22)] sm:w-[52%]" direction="left">
        <small className="font-black tracking-[.12em] text-brand-muted">TODAY AT ATLAS ACADEMY</small>
        <div className="mt-3 flex items-end justify-between"><div><b className="font-display text-5xl text-brand-orange">94%</b><p className="text-xs font-bold text-brand-muted">students present</p></div><span className="rounded-2xl bg-[#e9f5bf] px-3 py-2 text-xs font-black text-[#55751b]">486 students</span></div>
        <div className="mt-5 flex h-20 items-end gap-2 border-b border-[#dfd3c2] pb-1">{attendanceBars.map((height, index) => <i key={index} className="flex-1 rounded-t-lg bg-[#9ec52d]" style={{ height: `${height}%` }} />)}</div>
      </RevealDiv>
      <RevealDiv className="absolute left-[10%] top-[330px] z-20 w-[47%] rotate-2 rounded-[26px_8px_26px_26px] bg-[#eef7d2] p-4 text-brand-ink shadow-[0_18px_38px_rgba(0,0,0,.2)] sm:left-[15%] sm:top-[300px] sm:w-[38%]" delay={.1}>
        <BusFront className="text-[#5c8618]" /><b className="mt-2 block font-rounded text-2xl">12 active buses</b><p className="text-xs text-brand-muted">Live transport status across school routes.</p>
      </RevealDiv>
      <RevealDiv className="absolute bottom-8 left-0 z-30 w-[55%] -rotate-1 rounded-[8px_24px_24px_24px] bg-[#fff0df] p-4 text-brand-ink shadow-[0_18px_38px_rgba(0,0,0,.2)] sm:w-[44%]" delay={.18}>
        <MessageCircleMore className="text-brand-orange" /><small className="mt-2 block font-black tracking-wider text-brand-muted">PARENT MESSAGE</small><p className="mt-1 font-rounded text-sm font-bold">“The bus arrived safely. Thank you!”</p>
      </RevealDiv>
      <div className="absolute right-[18%] top-5 z-30 size-36 sm:size-44">
        <Image src="/images/services/school-route.png" alt="School and home route illustration" fill className="object-contain" sizes="180px" />
      </div>
    </div>
  );
}
