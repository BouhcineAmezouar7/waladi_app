import { ArrowRight, BookOpen, BusFront, MessageCircleMore, UsersRound } from "lucide-react";
import { AppButton } from "@/components/ui/AppButton";
import { SchoolOperationsCollage } from "./school/SchoolOperationsCollage";

const pillars = [
  { icon: BusFront, label: "Transport" },
  { icon: UsersRound, label: "Attendance" },
  { icon: BookOpen, label: "Learning" },
  { icon: MessageCircleMore, label: "Communication" },
];

export function ForSchoolsSection() {
  return (
    <section id="schools" aria-labelledby="schools-title" className="relative overflow-hidden bg-[#fff5e6] px-4 py-16 sm:px-8 sm:py-24 lg:px-12 xl:px-20">
      <div className="relative overflow-hidden rounded-[42px_42px_16px_42px] bg-[#321b13] px-5 py-10 text-white sm:px-9 sm:py-14 lg:px-12 xl:px-16">
        <div className="absolute -right-20 -top-24 size-80 rounded-full bg-brand-orange/25" aria-hidden="true" />
        <div className="relative grid items-center gap-10 xl:grid-cols-[.82fr_1.18fr] xl:gap-8">
          <div>
            <p className="mb-4 text-xs font-black tracking-[.17em] text-[#d7ee70]">BUILT WITH SCHOOLS IN MIND</p>
            <h2 id="schools-title" className="max-w-[720px] font-display text-[clamp(44px,5.2vw,76px)] font-extrabold leading-[.95] tracking-[-.045em] text-[#fff6e5]">
              A calmer school day <span className="text-[#ff8b27]">starts here.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">Bring students, staff, classes, transport, attendance and parent communication into one thoughtful workspace.</p>
            <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-4 sm:flex sm:flex-wrap sm:gap-6">
              {pillars.map(({ icon: Icon, label }) => <span key={label} className="flex items-center gap-2 text-xs font-extrabold text-white/85"><Icon size={18} className="text-[#cdea55]" />{label}</span>)}
            </div>
            <AppButton className="mt-9 w-full shadow-none sm:w-auto">Bring Wladi to your school <ArrowRight size={18} /></AppButton>
          </div>
          <SchoolOperationsCollage />
        </div>
      </div>
    </section>
  );
}
