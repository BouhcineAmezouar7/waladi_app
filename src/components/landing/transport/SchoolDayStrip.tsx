import { BellRing, BusFront, CheckCircle2, School } from "lucide-react";
import { schoolDayEvents } from "@/data/landing";

const eventIndexes = [0, 1, 2, 6];
const icons = [BusFront, CheckCircle2, School, BellRing];

export function SchoolDayStrip() {
  const events = eventIndexes.map((index) => schoolDayEvents[index]);

  return (
    <div className="relative mt-10 overflow-hidden rounded-[34px] bg-[#2d211b] px-5 py-7 text-white sm:px-8 sm:py-9 lg:px-10">
      <div className="absolute -right-14 -top-20 size-56 rounded-full bg-brand-orange/25" aria-hidden="true" />
      <div className="relative mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-black tracking-[.16em] text-[#d7ef75]">A SCHOOL DAY, AT A GLANCE</p>
          <h3 className="mt-2 max-w-2xl font-display text-3xl font-extrabold leading-none tracking-tight sm:text-4xl">
            The useful moments, without the noise.
          </h3>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-white/65">
          Clear route events help families know what happened and when. Updates appear only when participating schools confirm them.
        </p>
      </div>
      <div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <svg className="pointer-events-none absolute left-[8%] right-[8%] top-8 hidden h-5 w-[84%] text-brand-orange lg:block" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M4 10 C210 -5 315 23 500 9 S770 0 996 10" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="8 10" strokeLinecap="round" />
        </svg>
        {events.map((event, index) => {
          const Icon = icons[index];
          return (
            <article key={`${event.time}-${event.title}`} className="relative z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.07] p-3 backdrop-blur-sm lg:flex-col lg:items-start lg:bg-transparent lg:p-0">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl border-4 border-[#2d211b] bg-[#d6ed72] text-[#345415] shadow-[0_0_0_2px_rgba(255,255,255,.14)]">
                <Icon size={21} aria-hidden="true" />
              </span>
              <div className="lg:mt-3">
                <time className="text-[11px] font-black tracking-[.12em] text-[#f5b16d]">{event.time}</time>
                <h4 className="font-rounded text-base font-bold">{event.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-white/60">{event.detail}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
