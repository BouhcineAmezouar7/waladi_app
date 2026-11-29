import {
  ArrowRight,
  BookOpen,
  BusFront,
  MessageCircleMore,
  UsersRound,
  School,
} from "lucide-react";
import { AppButton } from "@/components/ui/AppButton";
import { SchoolOperationsCollage } from "./SchoolOperationsCollage";

const pillars = [
  { icon: BusFront, label: "Transport", color: "bg-[#e8f3b7] text-[#486516]" },
  {
    icon: UsersRound,
    label: "Attendance",
    color: "bg-[#d9effc] text-[#21658a]",
  },
  { icon: BookOpen, label: "Learning", color: "bg-[#ffe9ac] text-[#805514]" },
  {
    icon: MessageCircleMore,
    label: "Communication",
    color: "bg-[#fce0cf] text-[#a24720]",
  },
];

export function ForSchoolsSection() {
  return (
    <section
      id="schools"
      aria-labelledby="schools-title"
      className="relative isolate w-full overflow-hidden bg-[#fff7e5] px-5 py-20 text-brand-ink sm:px-8 sm:py-24 lg:px-12 xl:px-[5vw] xl:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 -z-10 size-[620px] rounded-full bg-[#ffe9ad]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 -z-10 size-96 rounded-full bg-[#f9d6bb]/45"
      />

      <div className="grid w-full items-center gap-12 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] xl:gap-12 2xl:gap-20">
        <div className="relative min-w-0">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e6ce95] bg-[#fffdf6] px-4 py-2 text-xs font-black uppercase tracking-[.12em] text-[#765122]">
            <School size={17} aria-hidden="true" className="text-[#b85a14]" />
            Made for schools
          </div>
          <h2
            id="schools-title"
            className="max-w-[760px] font-display text-[clamp(43px,5.1vw,82px)] font-extrabold leading-[1.02] tracking-[-.045em]"
          >
            Big little days.{" "}
            <span className="block text-[#b64b12]">Simpler school life.</span>
          </h2>
          <svg
            aria-hidden="true"
            viewBox="0 0 240 18"
            fill="none"
            className="mt-2 h-4 w-40 sm:w-56"
          >
            <path
              d="M4 12C65 1 159 1 235 8M43 15c43-7 110-8 159-5"
              stroke="#a6c52a"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">
            Bring students, staff, classes, school transport, attendance and
            parent communication together in one thoughtful workspace.
          </p>
          <ul className="mt-7 grid max-w-xl grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-5">
            {pillars.map(({ icon: Icon, label, color }) => (
              <li
                key={label}
                className="flex min-w-0 items-center gap-2.5 text-sm font-extrabold sm:text-base"
              >
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-[14px] ${color}`}
                >
                  <Icon size={20} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <AppButton
            href="#contact"
            className="mt-8 w-full gap-2 whitespace-normal bg-[#bc4b00] px-4 text-center text-base text-white shadow-none hover:bg-[#a84000] sm:w-auto sm:px-6"
          >
            Bring Wladi to your school{" "}
            <ArrowRight size={19} className="shrink-0" aria-hidden="true" />
          </AppButton>
        </div>

        <SchoolOperationsCollage />
      </div>
    </section>
  );
}
