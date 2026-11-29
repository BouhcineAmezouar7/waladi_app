import { SectionEyebrow, SectionTitle } from "@/components/ui/SectionTypography";
import { AcademicLearningTrail } from "./academic/AcademicLearningTrail";

export function AcademicSection() {
  return (
    <section id="academic" aria-labelledby="academic-title" className="relative overflow-hidden bg-[#eaf5be] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 xl:px-20 xl:py-28">
      <div className="absolute -right-28 -top-20 size-80 rounded-full bg-[#fff0af]" aria-hidden="true" />
      <div className="relative grid items-end gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <SectionEyebrow>GROWING, DAY BY DAY</SectionEyebrow>
          <SectionTitle id="academic-title" className="max-w-[820px] text-[clamp(44px,5.5vw,80px)]">
            Little wins deserve a <span>big moment.</span>
          </SectionTitle>
        </div>
        <p className="max-w-xl text-lg leading-relaxed text-[#5e634a] lg:justify-self-end">
          Progress, teacher feedback and the week ahead become one clear learning trail—useful context for the next family conversation, not a promise of outcomes.
        </p>
      </div>
      <AcademicLearningTrail />
    </section>
  );
}
