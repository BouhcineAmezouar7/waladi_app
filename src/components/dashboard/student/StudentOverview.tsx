"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  ChartColumn,
  Trophy,
  CalendarCheck,
  Star,
  Calculator,
  FlaskConical,
  Languages,
  Globe,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import {
  subjects,
  homework,
  schedule,
  times,
  events,
  attendance,
  achievements,
} from "@/data/student-dashboard";
import { useStudentDemo } from "./StudentDemoProvider";
import { Panel, ViewLink, DemoNotice, useStudentText } from "./StudentUI";
export const subjectIcons = {
  math: Calculator,
  arabic: BookOpen,
  science: FlaskConical,
  english: Languages,
  social: Globe,
};
export const asset = "/images/dashboard/student/";
export function useDateText() {
  const locale = useLocale();
  return (date: string) =>
    new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${date}T00:00:00Z`));
}
export function ProgressRows({ previous = false }: { previous?: boolean }) {
  const { t } = useStudentText();
  const reduced = useReducedMotion();
  return (
    <div className="grid gap-3">
      {subjects.map((s) => {
        const Icon = subjectIcons[s.id];
        const value = previous ? s.previous : s.score;
        return (
          <div key={s.id} className="flex items-center gap-3">
            <span
              className="grid size-10 shrink-0 place-items-center rounded-xl text-[#99500c]"
              style={{ background: s.color }}
            >
              <Icon size={21} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex justify-between gap-2 text-sm font-bold">
                <span>{t(s.id)}</span>
                <span>{value}%</span>
              </div>
              <div
                role="progressbar"
                aria-label={t(s.id)}
                aria-valuenow={value}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2.5 overflow-hidden rounded-full bg-[#f0e7da]"
              >
                <motion.div
                  className="h-full rounded-full bg-[#7ba51b]"
                  initial={reduced ? false : { width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: reduced ? 0 : 0.55 }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export function AchievementArt({ id }: { id: string }) {
  return ["reading-star", "homework-hero", "attentive-student"].includes(id) ? (
    <Image
      src={`${asset}${id}.webp`}
      width={112}
      height={104}
      alt=""
      className="mx-auto aspect-square w-full max-w-24 rounded-2xl object-contain"
    />
  ) : (
    <span className="mx-auto grid aspect-square w-full max-w-24 place-items-center rounded-3xl bg-[#fff0cf] text-[#c8830c]">
      <Trophy size={48} />
    </span>
  );
}
export function StudentOverview() {
  const { t } = useStudentText();
  const dateText = useDateText();
  const { done, toggleHomework } = useStudentDemo();
  const reduced = useReducedMotion();
  const pending = homework.filter((h) => !done.includes(h.id));
  const stats = [
    {
      label: "pendingHomework",
      value: pending.length,
      path: "homework",
      icon: BookOpen,
      color: "#fff4d9",
      ink: "#99500c",
    },
    {
      label: "classAverage",
      value: `${Math.round(subjects.reduce((n, s) => n + s.score, 0) / subjects.length)}%`,
      path: "grades",
      icon: ChartColumn,
      color: "#eff5d9",
      ink: "#486914",
    },
    {
      label: "achievements",
      value: achievements.length,
      path: "achievements",
      icon: Trophy,
      color: "#f3e8fa",
      ink: "#78429c",
    },
    {
      label: "attendance",
      value: `${Math.round((attendance.filter((a) => a.status !== "absent").length / attendance.length) * 100)}%`,
      path: "attendance",
      icon: CalendarCheck,
      color: "#e2f1f8",
      ink: "#246581",
    },
    {
      label: "learningPoints",
      value: achievements.reduce((n, a) => n + a.points, 0),
      path: "achievements",
      icon: Star,
      color: "#fff2d2",
      ink: "#99500c",
    },
  ];
  return (
    <div className="grid gap-4">
      <motion.section
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.45 }}
        className="relative isolate grid min-w-0 items-center overflow-hidden rounded-[26px] bg-[#f0f4d9] md:grid-cols-[.9fr_1.6fr]"
      >
        <div className="z-10 p-5 sm:p-7">
          <h2 className="font-rounded text-[clamp(1.8rem,3vw,3rem)] font-bold leading-tight">
            {t("hero1")}{" "}
            <span className="block text-[#c95700]">{t("hero2")}</span>
          </h2>
        </div>
        <div className="relative aspect-[4.6] min-h-28 self-stretch md:aspect-[4.6]">
          <Image
            src={`${asset}student-banner.webp`}
            alt=""
            fill
            sizes="(max-width: 767px) 100vw, 60vw"
            className="object-contain object-bottom"
          />
        </div>
      </motion.section>
      <div className="grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        {stats.map((s) => (
          <Link
            href={`/student/${s.path}`}
            key={s.label}
            className="flex min-w-0 flex-wrap items-center gap-3 rounded-[22px] p-3 sm:flex-nowrap sm:p-4 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
            style={{ background: s.color }}
          >
            <span
              className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/60"
              style={{ color: s.ink }}
            >
              <s.icon size={25} />
            </span>
            <div className="min-w-0">
              <p className="font-rounded text-2xl font-bold tabular-nums">
                {s.value}
              </p>
              <p className="text-xs font-semibold text-[#62574f]">
                {t(s.label)}
              </p>
            </div>
          </Link>
        ))}
      </div>
      <div className="grid min-w-0 gap-4 xl:grid-cols-3">
        <Panel
          title={t("todayClasses")}
          action={
            <ViewLink href="/student/timetable" label={t("viewTimetable")} />
          }
        >
          {schedule.mon.map((id, i) => {
            const Icon = subjectIcons[id];
            return (
              <div
                key={id}
                className="flex items-center gap-3 border-b border-[#eee5d8] py-3 last:border-0"
              >
                <span
                  dir="ltr"
                  className="rounded-lg bg-[#eff5d9] px-2 py-2 text-sm font-bold text-[#486914]"
                >
                  {times[i].slice(0, 5)}
                </span>
                <Icon size={22} className="shrink-0 text-[#c95700]" />
                <span className="font-bold">{t(id)}</span>
              </div>
            );
          })}
        </Panel>
        <Panel
          title={`${t("homework")} (${pending.length})`}
          action={<ViewLink href="/student/homework" label={t("viewAll")} />}
        >
          {pending.length ? (
            pending.slice(0, 3).map((h) => (
              <div
                key={h.id}
                className="flex items-start gap-3 border-b border-[#eee5d8] py-3 last:border-0"
              >
                <input
                  type="checkbox"
                  checked={false}
                  onChange={() => toggleHomework(h.id)}
                  aria-label={`${t("markDone")}: ${t(h.title)}`}
                  className="mt-1 size-5 shrink-0 accent-[#678b12]"
                />
                <Link
                  href={`/student/homework/${h.id}`}
                  className="min-w-0 flex-1"
                >
                  <strong className="block text-sm">{t(h.subject)}</strong>
                  <span className="block text-xs text-[#62574f]">
                    {t(h.title)}
                  </span>
                  <span className="mt-1 block text-xs text-[#99500c]">
                    {dateText(h.due)}
                  </span>
                </Link>
              </div>
            ))
          ) : (
            <p className="py-5 text-sm text-[#62574f]">{t("empty")}</p>
          )}
          <p className="mt-2 text-xs text-[#786b61]">{t("selfCheck")}</p>
        </Panel>
        <Panel
          title={t("myProgress")}
          action={<ViewLink href="/student/grades" label={t("thisTerm")} />}
        >
          <ProgressRows />
        </Panel>
        <Panel
          title={t("upcomingEvents")}
          action={
            <ViewLink href="/student/calendar" label={t("viewCalendar")} />
          }
        >
          {events.slice(0, 2).map((e) => (
            <div
              key={e.id}
              className="flex gap-3 border-b border-[#eee5d8] py-3 last:border-0"
            >
              <span className="grid min-w-14 place-items-center rounded-xl bg-[#eff5d9] p-2 font-bold text-[#486914]">
                {e.date.slice(-2)}
              </span>
              <div>
                <p className="text-sm font-bold">{t(e.title)}</p>
                <p className="text-xs text-[#62574f]">{dateText(e.date)}</p>
                <p dir="ltr" className="text-xs text-[#62574f]">
                  {e.time}
                </p>
              </div>
            </div>
          ))}
        </Panel>
        <Panel
          title={t("achievements")}
          action={
            <ViewLink href="/student/achievements" label={t("viewAll")} />
          }
        >
          <div className="grid grid-cols-3 gap-2">
            {achievements.slice(0, 3).map((a) => (
              <div key={a.id} className="text-center">
                <AchievementArt id={a.id} />
                <p className="mt-2 text-xs font-bold">{t(a.title)}</p>
              </div>
            ))}
          </div>
        </Panel>
        <section className="flex min-w-0 items-center overflow-hidden rounded-[23px] bg-[#fff3cb] p-3">
          <Image
            src={`${asset}encouragement.webp`}
            alt=""
            width={178}
            height={195}
            className="w-[42%] rounded-2xl object-contain"
          />
          <div className="p-3">
            <Star className="mb-2 text-[#b4780b]" />
            <h2 className="font-rounded text-2xl font-bold">{t("keepUp")}</h2>
            <p className="mt-2 text-sm text-[#62574f]">{t("encourage")}</p>
          </div>
        </section>
      </div>
      <DemoNotice />
    </div>
  );
}
