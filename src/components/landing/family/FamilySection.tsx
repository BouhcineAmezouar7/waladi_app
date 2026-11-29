import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton } from "@/components/ui/AppButton";
import {
  SectionEyebrow,
  SectionTitle,
} from "@/components/ui/SectionTypography";
import { FamilyConstellation } from "./FamilyConstellation";

export function FamilySection() {
  const t = useTranslations("Family");
  const benefits = t.raw("benefits") as string[];
  return (
    <section
      id="family"
      aria-labelledby="family-title"
      className="relative isolate overflow-hidden bg-[#fffaf1] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 xl:px-20 xl:py-28"
    >
      <div
        className="absolute -left-32 top-24 -z-10 size-80 rounded-full bg-[#fff0ce]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-36 bottom-10 -z-10 size-96 rounded-[42%_58%_51%_49%] bg-[#ecf6c8]"
        aria-hidden="true"
      />
      <div className="grid items-start gap-10 xl:grid-cols-[.72fr_1.28fr] xl:gap-12">
        <div className="xl:sticky xl:top-28">
          <SectionEyebrow>{t("eyebrow")}</SectionEyebrow>
          <SectionTitle
            id="family-title"
            className="max-w-[680px] text-[clamp(44px,5.3vw,76px)]"
          >
            {t("title")} <span>{t("titleAccent")}</span>
          </SectionTitle>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-muted">
            {t("description")}
          </p>
          <ul className="mt-7 grid gap-3 text-sm font-extrabold text-brand-ink sm:grid-cols-2 xl:grid-cols-1">
            {benefits.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="text-[#719d16]" size={21} />
                {item}
              </li>
            ))}
          </ul>
          <AppButton secondary className="mt-8 w-full sm:w-auto">
            {t("cta")} <ArrowRight size={18} className="rtl:rotate-180" />
          </AppButton>
          <div className="mt-6 flex max-w-md items-start gap-3 rounded-2xl border border-[#dfd4c7] bg-white/70 p-4 text-xs leading-relaxed text-brand-muted">
            <ShieldCheck className="shrink-0 text-[#628a18]" size={21} />
            <p>
              <strong className="block text-brand-ink">
                {t("accessTitle")}
              </strong>{" "}
              {t("accessText")}
            </p>
          </div>
        </div>
        <FamilyConstellation />
      </div>
    </section>
  );
}
