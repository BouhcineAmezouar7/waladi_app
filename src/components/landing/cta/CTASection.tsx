import { ArrowRight, Building2, ShieldCheck, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton } from "@/components/ui/AppButton";
import { SectionEyebrow } from "@/components/ui/SectionTypography";
import { CTAVisual } from "./CTAVisual";
import { AuthTrigger } from "@/components/auth/modal/AuthTrigger";

export function CTASection() {
  const t = useTranslations("CTA");
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-brand-orange px-5 pb-0 pt-14 text-white sm:px-8 sm:pt-16 lg:px-12 xl:px-20"
    >
      <svg
        className="absolute inset-x-0 top-0 h-12 w-full -translate-y-1 text-[#fffaf1]"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 0H1440V15C1130 70 890 0 670 30S230 62 0 17Z"
          fill="currentColor"
        />
      </svg>
      <div className="relative grid items-center gap-4 py-6 sm:py-8 lg:min-h-[590px] lg:grid-cols-[.95fr_1.05fr] lg:py-0">
        <div className="relative z-20 pt-10 text-center lg:pt-0 lg:text-start">
          <SectionEyebrow className="text-[#31420f]">
            {t("eyebrow")}
          </SectionEyebrow>
          <h2 className="mx-auto max-w-[760px] font-display text-[clamp(44px,6vw,84px)] font-extrabold leading-[.93] tracking-[-.045em] rtl:tracking-normal lg:mx-0">
            {t("title")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80 lg:mx-0">
            {t("description")}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <AuthTrigger
              intent="register"
              className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-white px-7 text-[17px] font-black text-brand-orange transition hover:-translate-y-0.5 hover:bg-[#fff8eb] focus-visible:outline-2 focus-visible:outline-white"
            >
              {t("primary")} <ArrowRight size={18} className="rtl:rotate-180" />
            </AuthTrigger>
            <AppButton
              secondary
              href="#schools"
              className="border-white/70 text-white hover:border-white hover:bg-white/10"
            >
              <Building2 size={18} /> {t("secondary")}
            </AppButton>
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-bold text-white/75 lg:justify-start">
            <span className="flex items-center gap-2">
              <ShieldCheck size={17} /> {t("verified")}
            </span>
            <span className="flex items-center gap-2">
              <Sparkles size={17} /> {t("calmView")}
            </span>
          </div>
        </div>
        <CTAVisual />
      </div>
    </section>
  );
}
