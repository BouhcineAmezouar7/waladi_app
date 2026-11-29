import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { AppButton } from "@/components/ui/AppButton";
import {
  SectionEyebrow,
  SectionTitle,
} from "@/components/ui/SectionTypography";
import { FamilyConstellation } from "./FamilyConstellation";

export function FamilySection() {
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
          <SectionEyebrow>ONE FAMILY SPACE</SectionEyebrow>
          <SectionTitle
            id="family-title"
            className="max-w-[680px] text-[clamp(44px,5.3vw,76px)]"
          >
            Every child. Every update. <span>Close.</span>
          </SectionTitle>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-muted">
            Verified parents can follow children at different participating
            schools, with transport, learning and meaningful school messages
            gathered in one calm place.
          </p>
          <ul className="mt-7 grid gap-3 text-sm font-extrabold text-brand-ink sm:grid-cols-2 xl:grid-cols-1">
            {[
              "One view for every child",
              "Teacher notes and school news",
              "Homework, grades and attendance",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="text-[#719d16]" size={21} />
                {item}
              </li>
            ))}
          </ul>
          <AppButton secondary className="mt-8 w-full sm:w-auto">
            Explore the family space <ArrowRight size={18} />
          </AppButton>
          <div className="mt-6 flex max-w-md items-start gap-3 rounded-2xl border border-[#dfd4c7] bg-white/70 p-4 text-xs leading-relaxed text-brand-muted">
            <ShieldCheck className="shrink-0 text-[#628a18]" size={21} />
            <p>
              <strong className="block text-brand-ink">
                Verified family access
              </strong>{" "}
              Information is intended for verified parents and authorized school
              staff according to their role.
            </p>
          </div>
        </div>
        <FamilyConstellation />
      </div>
    </section>
  );
}
