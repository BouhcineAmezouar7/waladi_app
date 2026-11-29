import Image from "next/image";
import { ArrowRight, Building2, ShieldCheck, Sparkles } from "lucide-react";
import { AppButton } from "@/components/ui/AppButton";

export function CTASection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-brand-orange px-5 pb-0 pt-14 text-white sm:px-8 sm:pt-16 lg:px-12 xl:px-20">
      <svg className="absolute inset-x-0 top-0 h-12 w-full -translate-y-1 text-[#fffaf1]" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1440V15C1130 70 890 0 670 30S230 62 0 17Z" fill="currentColor" /></svg>
      <div className="relative grid min-h-[690px] items-center gap-4 sm:min-h-[720px] lg:min-h-[590px] lg:grid-cols-[.95fr_1.05fr]">
        <div className="relative z-20 pt-10 text-center lg:pt-0 lg:text-left">
          <p className="mb-4 text-xs font-black tracking-[.17em] text-[#fff0b5]">READY WHEN YOU ARE</p>
          <h2 className="mx-auto max-w-[760px] font-display text-[clamp(44px,6vw,84px)] font-extrabold leading-[.93] tracking-[-.045em] lg:mx-0">Make every school day a little easier.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80 lg:mx-0">Stay close to the moments that matter—from the morning route to the last school update.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <AppButton className="bg-white text-brand-orange shadow-none hover:bg-[#fff8eb]">Get started with Wladi <ArrowRight size={18} /></AppButton>
            <AppButton secondary href="#schools" className="border-white/70 text-white hover:border-white hover:bg-white/10"><Building2 size={18} /> For schools</AppButton>
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-bold text-white/75 lg:justify-start">
            <span className="flex items-center gap-2"><ShieldCheck size={17} /> Verified access</span>
            <span className="flex items-center gap-2"><Sparkles size={17} /> One calm family view</span>
          </div>
        </div>
        <div className="relative min-h-[360px] self-end sm:min-h-[410px] lg:min-h-[560px]">
          <div className="absolute bottom-[-28%] left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-[#cdec48] sm:size-[560px]" />
          <Image src="/images/cta/celebrating-children.png" alt="Two smiling Moroccan schoolchildren celebrating together" fill className="z-10 object-contain object-bottom" sizes="(max-width: 1024px) 80vw, 660px" />
          <div className="absolute right-[4%] top-[12%] z-20 size-20 rotate-12 sm:size-28"><Image src="/images/decorations/star.png" alt="" fill className="object-contain" sizes="120px" /></div>
          <div className="absolute bottom-[5%] left-0 z-20 size-20 -rotate-12 sm:size-28"><Image src="/images/decorations/book.png" alt="" fill className="object-contain" sizes="120px" /></div>
        </div>
      </div>
    </section>
  );
}
