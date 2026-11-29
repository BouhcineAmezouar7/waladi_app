import {
  ArrowUpRight,
  BookOpen,
  BusFront,
  CalendarCheck,
  MessageCircleMore,
  School,
} from "lucide-react";
import { AppButton } from "@/components/ui/AppButton";
import { SchoolOperationsCollage } from "./SchoolOperationsCollage";

const pillars = [
  {
    icon: BusFront,
    title: "Transport",
    text: "Coordinate routes and bus updates.",
    color: "text-[#9b510d]",
  },
  {
    icon: CalendarCheck,
    title: "Attendance",
    text: "Keep daily student records organized.",
    color: "text-[#50731b]",
  },
  {
    icon: BookOpen,
    title: "Learning",
    text: "Bring classes and academic records together.",
    color: "text-[#246c8b]",
  },
  {
    icon: MessageCircleMore,
    title: "Communication",
    text: "Keep parents and school staff connected.",
    color: "text-[#9b492f]",
  },
];

export function ForSchoolsSection() {
  return (
    <section
      id="schools"
      aria-labelledby="schools-title"
      className="relative w-full bg-[#fbf7f0] px-5 py-16 text-[#281a13] sm:px-9 sm:py-24 lg:px-[5.5vw] lg:py-24"
    >
      <div className="isolate overflow-hidden rounded-[30px] bg-[#dceaa0] sm:rounded-[48px]">
        <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,.9fr)]">
          <div className="relative z-10 flex min-w-0 flex-col justify-center px-6 pt-9 pb-7 sm:px-12 sm:pt-12 lg:py-12 xl:px-16 xl:py-16">
            <div className="mb-6 flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[.13em] text-[#40551d]">
              <School size={21} strokeWidth={1.8} aria-hidden="true" />
              For schools &amp; educators
            </div>
            <h2
              id="schools-title"
              className="font-display text-[clamp(2.5rem,5.2vw,5rem)] font-extrabold leading-[1.01] tracking-[-.055em]"
            >
              Less admin.
              <span className="block text-[#3d591c]">More room</span>
              <span className="block">
                to teach<span className="text-[#b94b09]">.</span>
              </span>
            </h2>
            <p className="mt-6 max-w-[29rem] text-base leading-relaxed text-[#40502c] sm:text-lg">
              Bring your school community together. Manage students, staff,
              classes, transport and parent communication in one thoughtful
              workspace.
            </p>
            <div className="mt-7">
              <AppButton
                href="#contact"
                className="group min-h-14 w-full gap-3 whitespace-normal bg-[#283d1d] px-5 text-center text-[15px] text-white shadow-none hover:bg-[#172a12] hover:shadow-none motion-reduce:transform-none sm:w-auto sm:px-7 sm:text-base"
              >
                Bring Wladi to your school
                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </AppButton>
            </div>
          </div>
          <SchoolOperationsCollage />
        </div>
      </div>
      <ul className="mt-8 grid grid-cols-1 divide-y divide-[#e4d9c9] border-y border-[#e4d9c9] sm:grid-cols-2 sm:divide-y-0 lg:mt-10 lg:grid-cols-4 lg:divide-x">
        {pillars.map(({ icon: Icon, title, text, color }) => (
          <li
            key={title}
            className="flex min-w-0 items-start gap-3 px-1 py-5 sm:px-4 lg:px-5 lg:py-6 lg:first:pl-0 lg:last:pr-0"
          >
            <Icon
              size={25}
              strokeWidth={1.8}
              aria-hidden="true"
              className={`mt-0.5 shrink-0 ${color}`}
            />
            <div className="min-w-0">
              <h3 className="font-rounded text-lg font-bold leading-tight">
                {title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#62574f]">
                {text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
