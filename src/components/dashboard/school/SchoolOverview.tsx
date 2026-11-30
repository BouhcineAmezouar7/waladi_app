"use client";
import { useState } from "react";
import Image from "next/image";
import {
  BusFront,
  CalendarCheck,
  CalendarDays,
  ChartColumn,
  GraduationCap,
  Layers,
  Mail,
  Megaphone,
  UsersRound,
  UserRoundPlus,
  Zap,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { attendanceDays } from "@/data/school-dashboard";
import { useSchoolDemo } from "./SchoolDemoProvider";
import { Panel, Pill, ViewLink, useSchoolText } from "./SchoolUI";

const tiles = [
  {
    label: "students",
    value: "1,248",
    icon: UsersRound,
    style: "bg-[#f0f5d9] text-[#486914]",
  },
  {
    label: "teachers",
    value: "68",
    icon: GraduationCap,
    style: "bg-[#fcf0d9] text-[#98500c]",
  },
  {
    label: "classes",
    value: "42",
    icon: Layers,
    style: "bg-[#f3e8fa] text-[#78429c]",
  },
  {
    label: "buses",
    value: "12",
    icon: BusFront,
    style: "bg-[#e2f1f8] text-[#246581]",
  },
  {
    label: "attendance",
    value: "94%",
    icon: CalendarCheck,
    style: "bg-[#fff2d2] text-[#99500c]",
  },
] as const;
const quick = [
  {
    label: "addStudent",
    href: "/school/students?create=1",
    icon: UserRoundPlus,
    style: "bg-[#eff5d9] text-[#486914]",
  },
  {
    label: "addTeacher",
    href: "/school/teachers?create=1",
    icon: GraduationCap,
    style: "bg-[#fff0cf] text-[#99500c]",
  },
  {
    label: "createEvent",
    href: "/school/calendar?create=1",
    icon: CalendarDays,
    style: "bg-[#f3e8fa] text-[#78429c]",
  },
  {
    label: "newAnnouncement",
    href: "/school/announcements?create=1",
    icon: Megaphone,
    style: "bg-[#fce7d8] text-[#a74c18]",
  },
] as const;
export function SchoolOverview() {
  const { t, text } = useSchoolText();
  const { records, preferences } = useSchoolDemo();
  const [week, setWeek] = useState("week");
  const rates = week === "week" ? [92, 93, 94, 95, 94] : [90, 92, 93, 92, 93];
  const activities = records.calendar
    .filter((r) => r.dateLabel === "2026-11-30")
    .sort((a, b) => a.time.localeCompare(b.time));
  const requests = records.requests.filter((r) => r.status === "@pending");
  return (
    <div className="grid gap-4 pb-4 sm:gap-5">
      <section className="relative isolate overflow-hidden rounded-[26px] bg-[#f2f2db] px-5 py-6 sm:px-7 lg:py-7">
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#fff3d8] to-[#eaf0df]" />
        <div className="relative z-10 max-w-md lg:w-[42%]">
          <h2 className="font-rounded text-[clamp(1.8rem,3vw,2.9rem)] font-black leading-tight">
            {preferences.name === "Lycée Al Manar"
              ? t("school")
              : preferences.name}
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#62574f] sm:text-base">
            {t("banner")}
          </p>
          <p className="mt-3 text-xs font-bold text-[#627b24]">{t("demo")}</p>
        </div>
        <div className="relative -mb-6 mt-4 aspect-[5.4] lg:absolute lg:inset-y-0 lg:end-0 lg:mt-0 lg:mb-0 lg:w-[58%]">
          <Image
            src="/images/dashboard/school/school-banner.webp"
            alt=""
            fill
            sizes="(min-width:1024px) 50vw, 90vw"
            className="object-contain object-bottom lg:object-cover lg:object-center"
          />
        </div>
      </section>
      <div className="grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 md:grid-cols-3 2xl:grid-cols-5">
        {tiles.map(({ label, value, icon: Icon, style }) => (
          <Link
            href={`/school/${label === "buses" ? "transport/buses" : label}`}
            key={label}
            className={`flex min-w-0 items-center gap-3 rounded-[23px] p-3.5 sm:p-4 ${style}`}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/65">
              <Icon size={25} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-rounded text-2xl font-black leading-tight text-[#281a13] sm:text-[28px]">
                {value}
              </p>
              <p className="text-xs font-bold sm:text-sm">{t(label)}</p>
            </div>
          </Link>
        ))}
      </div>
      <p className="-mt-2 text-[11px] text-[#786b61]">{t("sampleSubset")}</p>
      <div className="grid gap-4 xl:grid-cols-3">
        <Panel
          title={
            <span className="flex items-center gap-2">
              <ChartColumn size={22} className="text-[#c95700]" />
              {t("attendanceOverview")}
            </span>
          }
          action={
            <select
              aria-label={t("week")}
              value={week}
              onChange={(e) => setWeek(e.target.value)}
              className="rounded-full bg-[#eff5d9] px-3 py-2 text-xs font-bold text-[#486914]"
            >
              <option value="week">{t("week")}</option>
              <option value="lastWeek">{t("lastWeek")}</option>
            </select>
          }
        >
          <div className="relative flex h-44 items-end justify-between gap-2 pt-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-6 top-5 flex flex-col justify-between"
            >
              {[100, 75, 50, 25, 0].map((n) => (
                <div
                  key={n}
                  className="border-t border-dashed border-[#eadfce]"
                />
              ))}
            </div>
            {rates.map((rate, i) => (
              <div
                key={i}
                className="relative z-10 flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1"
              >
                <span className="text-xs font-black">{rate}%</span>
                <div className="relative w-full flex-1">
                  <div
                    className="absolute inset-x-[8%] bottom-0 rounded-t-xl bg-linear-to-t from-[#c0da63] to-[#89b520] motion-safe:transition-all"
                    style={{ height: `${rate}%` }}
                  />
                </div>
                <span className="text-[11px] text-[#786b61]">
                  {t(attendanceDays[i])}
                </span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel
          title={
            <span className="flex items-center gap-2">
              <CalendarDays size={21} className="text-[#c95700]" />
              {t("activities")}
            </span>
          }
          action={<ViewLink href="/school/calendar" label={t("viewAll")} />}
        >
          <div className="divide-y divide-[#eee5d8]">
            {activities.length ? (
              activities.slice(0, 4).map((r, i) => (
                <div
                  key={r.id}
                  className="flex items-center gap-2 py-2.5 first:pt-0 last:pb-0"
                >
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-xl ${["bg-[#f3e8fa] text-[#78429c]", "bg-[#fce7d8] text-[#a74c18]", "bg-[#fff0cf] text-[#99500c]"][i % 3]}`}
                  >
                    <CalendarDays size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold">{text(r.title)}</p>
                    <p dir="ltr" className="text-start text-xs text-[#786b61]">
                      {r.time}
                    </p>
                  </div>
                  <Pill value={r.status} />
                </div>
              ))
            ) : (
              <p className="text-sm text-[#786b61]">{t("noEvents")}</p>
            )}
          </div>
        </Panel>
        <Panel
          title={
            <span className="flex items-center gap-2">
              <Mail size={21} className="text-[#c95700]" />
              {t("recentRequests")}
            </span>
          }
          action={<ViewLink href="/school/requests" label={t("viewAll")} />}
        >
          <div className="divide-y divide-[#eee5d8]">
            {requests.length ? (
              requests.slice(0, 3).map((r, i) => (
                <div
                  key={r.id}
                  className="flex items-center gap-2 py-2.5 first:pt-0 last:pb-0"
                >
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-xl ${i === 1 ? "bg-[#eff5d9] text-[#486914]" : "bg-[#fff0cf] text-[#99500c]"}`}
                  >
                    <UserRoundPlus size={19} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold">{text(r.title)}</p>
                    <p className="text-xs text-[#786b61]">{text(r.name)}</p>
                  </div>
                  <Pill value={r.status} />
                </div>
              ))
            ) : (
              <p className="text-sm text-[#786b61]">{t("empty")}</p>
            )}
          </div>
        </Panel>
        <Panel
          title={
            <span className="flex items-center gap-2">
              <Layers size={21} className="text-[#c95700]" />
              {t("classOverview")}
            </span>
          }
          action={<ViewLink href="/school/classes" label={t("viewAll")} />}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs sm:text-sm">
              <thead className="bg-[#f7f0e4]">
                <tr>
                  {["class", "students", "attendance"].map((k) => (
                    <th key={k} className="px-2 py-2 text-start font-bold">
                      {t(k)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {records.classes.slice(0, 5).map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-[#eee5d8] last:border-0"
                  >
                    <td className="px-2 py-2 font-bold">{text(r.name)}</td>
                    <td className="px-2 py-2">{r.count}</td>
                    <td className="px-2 py-2">
                      <span className="rounded-full bg-[#eff5d9] px-2 py-1 font-bold text-[#486914]">
                        {r.rate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel
          title={
            <span className="flex items-center gap-2">
              <BusFront size={21} className="text-[#c95700]" />
              {t("transport")}
            </span>
          }
          action={
            <ViewLink href="/school/transport/tracking" label={t("viewLive")} />
          }
        >
          <div className="grid grid-cols-1 items-center gap-3 min-[390px]:grid-cols-[.85fr_1.15fr]">
            <div className="relative aspect-[1.35]">
              <Image
                src="/images/dashboard/school/school-bus.webp"
                alt=""
                fill
                sizes="160px"
                className="object-contain"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { k: "buses", n: records.buses.length },
                { k: "routes", n: records.routes.length },
              ].map((s) => (
                <div
                  key={s.k}
                  className="rounded-xl bg-[#f8f1e5] px-2 py-3 text-center"
                >
                  <p className="font-rounded text-2xl font-bold text-[#486914]">
                    {s.n}
                  </p>
                  <p className="text-xs">{t(s.k)}</p>
                </div>
              ))}
            </div>
          </div>
        </Panel>
        <Panel
          title={
            <span className="flex items-center gap-2">
              <Zap size={21} className="text-[#c95700]" />
              {t("quickActions")}
            </span>
          }
        >
          <div className="grid grid-cols-1 gap-3 min-[390px]:grid-cols-2">
            {quick.map(({ label, href, icon: Icon, style }) => (
              <Link
                key={label}
                href={href}
                className={`flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl p-3 text-center text-sm font-bold hover:brightness-95 ${style}`}
              >
                <Icon size={29} strokeWidth={1.8} />
                {t(label)}
              </Link>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
