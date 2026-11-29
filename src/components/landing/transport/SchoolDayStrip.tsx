"use client";

import { BusFront, Check, Clock3, House, School } from "lucide-react";
import { useTranslations } from "next-intl";
import type { TransportStep } from "./journey-data";

const icons = [Clock3, BusFront, School, House];

export function SchoolDayStrip({
  step,
  onStepChange,
}: {
  step: number;
  onStepChange: (step: number) => void;
}) {
  const t = useTranslations("Transportation");
  const journeySteps = t.raw("steps") as TransportStep[];
  return (
    <div
      role="group"
      aria-label={t("chooseEvent")}
      className="grid grid-cols-2 gap-2 sm:grid-cols-4"
    >
      {journeySteps.map((event, i) => {
        const Icon = icons[i];
        const active = step === i;
        return (
          <button
            key={event.title}
            type="button"
            aria-pressed={active}
            onClick={() => onStepChange(i)}
            className={`group flex min-w-0 flex-col items-start gap-2 rounded-[18px] border p-3 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527c18] motion-reduce:transition-none ${active ? "border-[#a6c04f] bg-[#eaf4c7]" : "border-[#ece4d7] bg-[#fffcf6] hover:border-[#b4cb66]"}`}
          >
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-xl ${active ? "bg-[#bcd84b] text-[#345415]" : "bg-[#f4e9d5] text-[#72512c]"}`}
            >
              {i < step ? (
                <Check size={16} aria-hidden="true" />
              ) : (
                <Icon size={17} aria-hidden="true" />
              )}
            </span>
            <span className="block min-w-0">
              <span className="block text-[10px] font-black text-[#795c40]">
                {event.time}
              </span>
              <span className="mt-1 block text-xs font-extrabold leading-snug text-brand-ink sm:text-[13px]">
                {event.title}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
