"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  UsersRound,
  GraduationCap,
  CalendarCheck,
  BookOpen,
  Trophy,
  CalendarDays,
  MessageCircleMore,
  ChartColumn,
  FilePlus2,
  Send,
  Megaphone,
  Zap,
  Layers,
  ClipboardCheck,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  classes,
  students,
  schedule,
  subjects,
  demoDate,
} from "@/data/teacher-dashboard";
import { useTeacherDemo } from "./TeacherDemoProvider";
import { Panel, Pill, ViewLink, useTeacherText } from "./TeacherUI";
const quick = [
  {
    label: "createHomework",
    path: "/homework?create=1",
    icon: FilePlus2,
    style: "bg-[#eff5d9] text-[#486914]",
  },
  {
    label: "addGrade",
    path: "/grades?create=1",
    icon: ChartColumn,
    style: "bg-[#fff0cf] text-[#99500c]",
  },
  {
    label: "takeAttendance",
    path: "/attendance",
    icon: ClipboardCheck,
    style: "bg-[#f3e8fa] text-[#78429c]",
  },
  {
    label: "sendMessage",
    path: "/messages",
    icon: Send,
    style: "bg-[#dff1fa] text-[#246581]",
  },
  {
    label: "postAnnouncement",
    path: "/announcements?create=1",
    icon: Megaphone,
    style: "bg-[#fce7d8] text-[#a74c18]",
  },
] as const;
export function TeacherOverview() {
  const { t, text } = useTeacherText();
  const { records, attendance, threads, unread } = useTeacherDemo();
  const reduced = useReducedMotion();
  const [classId, setClassId] = useState<string>(classes[0].id);
  const classStudents = students.filter((s) => s.classId === classId);
  const className = text(classes.find((c) => c.id === classId)!.name);
  const marks = attendance[demoDate] ?? {};
  const present = classStudents.filter((s) => marks[s.id] === "present").length;
  const late = classStudents.filter((s) => marks[s.id] === "late").length;
  const absent = classStudents.filter((s) => marks[s.id] === "absent").length;
  const unmarked = classStudents.length - present - late - absent;
  const rate =
    present + late + absent
      ? Math.round(((present + late) / (present + late + absent)) * 100)
      : null;
  const allMarks = students.filter((s) => marks[s.id]);
  const overall = allMarks.length
    ? Math.round(
        (allMarks.filter((s) => marks[s.id] !== "absent").length /
          allMarks.length) *
          100,
      )
    : null;
  const classGrades = records.grades.filter((g) =>
    classStudents.some((s) => s.id === g.studentId),
  );
  const average = classGrades.length
    ? Math.round(
        (classGrades.reduce((sum, g) => sum + Number(g.score), 0) /
          classGrades.length) *
          5,
      )
    : null;
  const pending = records.homework.filter((h) => h.status === "@pending");
  const events = records.calendar
    .filter((e) => e.date >= demoDate)
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  const stats = [
    {
      label: "students",
      value: students.length,
      path: "/students",
      icon: UsersRound,
      style: "bg-[#f0f5d9] text-[#486914]",
    },
    {
      label: "classes",
      value: classes.length,
      path: "/classes",
      icon: GraduationCap,
      style: "bg-[#fcf0d9] text-[#98500c]",
    },
    {
      label: "todayAttendance",
      value: overall === null ? "—" : `${overall}%`,
      path: "/attendance",
      icon: CalendarCheck,
      style: "bg-[#f3e8fa] text-[#78429c]",
    },
    {
      label: "pendingHomework",
      value: pending.length,
      path: "/homework",
      icon: BookOpen,
      style: "bg-[#e2f1f8] text-[#246581]",
    },
    {
      label: "classAverage",
      value: average === null ? "—" : `${average}%`,
      path: "/grades",
      icon: Trophy,
      style: "bg-[#fff2d2] text-[#99500c]",
    },
  ] as const;
  const performance = subjects.map((subject) => {
    const values = classGrades.filter((g) => g.subject === subject);
    return {
      subject,
      value: values.length
        ? Math.round(
            (values.reduce((sum, g) => sum + Number(g.score), 0) /
              values.length) *
              5,
          )
        : null,
    };
  });
  const selector = (
    <select
      aria-label={t("selectClass")}
      value={classId}
      onChange={(e) => setClassId(e.target.value)}
      className="max-w-full rounded-full bg-[#eff5d9] px-3 py-2 text-xs font-bold text-[#486914]"
    >
      {classes.map((c) => (
        <option key={c.id} value={c.id}>
          {text(c.name)}
        </option>
      ))}
    </select>
  );
  return (
    <div className="grid gap-4 pb-5 sm:gap-5">
      <section className="relative isolate overflow-hidden rounded-[26px] bg-[#f4f3db] px-5 py-6 sm:px-7 lg:py-7">
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#fff3d8] to-[#eaf0df]" />
        <div className="relative z-10 lg:w-[38%]">
          <h2 className="max-w-md font-rounded text-[clamp(1.8rem,3vw,2.75rem)] font-black leading-tight">
            {t("banner")}
          </h2>
          <p className="mt-3 text-xs font-bold text-[#627b24]">{t("demo")}</p>
        </div>
        <motion.div
          initial={reduced ? false : { opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduced ? 0 : 0.5 }}
          className="relative -mb-6 mt-4 aspect-[5.8] lg:absolute lg:inset-y-0 lg:end-0 lg:mt-0 lg:mb-0 lg:w-[62%]"
        >
          <Image
            src="/images/dashboard/teacher/teacher-banner.webp"
            alt=""
            fill
            sizes="(min-width:1024px) 52vw, 90vw"
            className="object-contain object-bottom"
          />
        </motion.div>
      </section>
      <div className="grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 sm:grid-cols-3 2xl:grid-cols-5">
        {stats.map(({ label, value, path, icon: Icon, style }) => (
          <Link
            key={label}
            href={`/teacher${path}`}
            className={`flex min-w-0 items-center gap-3 rounded-[23px] p-3.5 transition-colors hover:brightness-95 sm:p-4 ${style}`}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/65">
              <Icon size={24} />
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
      <div className="grid gap-4 xl:grid-cols-3">
        <Panel
          title={
            <span className="flex items-center gap-2">
              <Layers size={22} className="text-[#c95700]" />
              {t("classes")}
            </span>
          }
          action={selector}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-3 rounded-2xl bg-[#fff0cf] p-3">
            <div className="relative aspect-[1.3]">
              <Image
                src="/images/dashboard/teacher/class-art.webp"
                alt=""
                fill
                sizes="180px"
                className="object-contain object-bottom"
              />
            </div>
            <div>
              <p className="font-rounded text-lg font-black">{className}</p>
              <p className="mt-1 text-xs font-bold text-[#786b61]">
                {classStudents.length} {t("students")}
              </p>
              <div className="mt-3">
                <ViewLink
                  href={`/teacher/classes/${classId}`}
                  label={t("viewClass")}
                />
              </div>
            </div>
          </div>
        </Panel>
        <Panel
          title={
            <span className="flex items-center gap-2">
              <CalendarDays size={22} className="text-[#c95700]" />
              {t("todaySchedule")}
            </span>
          }
          action={<ViewLink href="/teacher/timetable" label={t("viewAll")} />}
        >
          <div className="divide-y divide-[#eee5d8]">
            {schedule
              .filter((s) => s.day === "@mon")
              .map((s, i) => (
                <div key={s.id} className="flex items-center gap-2 py-2.5">
                  <span
                    dir="ltr"
                    className="shrink-0 text-xs font-bold text-[#786b61]"
                  >
                    {s.start}–{s.end}
                  </span>
                  <BookOpen
                    size={18}
                    className={
                      [
                        "text-[#a86b14]",
                        "text-[#b54179]",
                        "text-[#246581]",
                        "text-[#78429c]",
                      ][i % 4]
                    }
                  />
                  <span className="min-w-0 flex-1 text-sm font-bold">
                    {text(s.subject)}
                    <span className="block text-[11px] font-normal text-[#786b61]">
                      {text(classes.find((c) => c.id === s.classId)!.name)}
                    </span>
                  </span>
                </div>
              ))}
          </div>
        </Panel>
        <Panel
          title={
            <span className="flex items-center gap-2">
              <CalendarCheck size={22} className="text-[#c95700]" />
              {t("attendance")}
            </span>
          }
          action={
            <ViewLink href="/teacher/attendance" label={t("takeAttendance")} />
          }
        >
          <div className="flex flex-wrap items-center justify-around gap-3">
            <div
              className="relative grid size-28 shrink-0 place-items-center rounded-full"
              style={{
                background: `conic-gradient(#8ab51e 0% ${rate ?? 0}%,#ede5d8 ${rate ?? 0}% 100%)`,
              }}
            >
              <div className="grid size-[88px] place-content-center rounded-full bg-[#fffdf9] text-center">
                <span className="font-rounded text-2xl font-black">
                  {rate === null ? "—" : `${rate}%`}
                </span>
                <span className="text-[10px] text-[#786b61]">{className}</span>
              </div>
            </div>
            <div className="min-w-[120px] flex-1 space-y-2">
              {[
                { label: "present", n: present, c: "bg-[#8ab51e]" },
                { label: "late", n: late, c: "bg-[#ffb500]" },
                { label: "absent", n: absent, c: "bg-[#d55b45]" },
                { label: "unmarked", n: unmarked, c: "bg-[#d8cbb8]" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-2 text-sm">
                  <span className={`size-2.5 rounded-full ${s.c}`} />
                  <span className="flex-1">{t(s.label)}</span>
                  <strong>{s.n}</strong>
                </div>
              ))}
            </div>
          </div>
        </Panel>
        <Panel
          title={
            <span className="flex items-center gap-2">
              <BookOpen size={22} className="text-[#c95700]" />
              {t("homework")}
              <span className="rounded-full bg-[#c95700] px-2 text-xs text-white">
                {pending.length}
              </span>
            </span>
          }
          action={<ViewLink href="/teacher/homework" label={t("viewAll")} />}
        >
          <div className="divide-y divide-[#eee5d8]">
            {pending.slice(0, 4).map((h) => (
              <div key={h.id} className="flex items-center gap-2 py-2.5">
                <BookOpen size={18} className="shrink-0 text-[#99500c]" />
                <span className="min-w-0 flex-1 text-sm font-bold">
                  {text(h.title)}
                  <span
                    className="block text-xs font-normal text-[#786b61]"
                    dir="ltr"
                  >
                    {h.due}
                  </span>
                </span>
                <Pill value={h.status} />
              </div>
            ))}
            {!pending.length && (
              <p className="text-sm text-[#786b61]">{t("empty")}</p>
            )}
          </div>
        </Panel>
        <Panel
          title={
            <span className="flex items-center gap-2">
              <MessageCircleMore size={22} className="text-[#c95700]" />
              {t("recentMessages")}
            </span>
          }
          action={<ViewLink href="/teacher/messages" label={t("viewAll")} />}
        >
          <div className="divide-y divide-[#eee5d8]">
            {threads.slice(0, 3).map((r) => (
              <Link
                key={r.id}
                href={`/teacher/messages/${r.id}`}
                className="flex items-center gap-2 py-2.5"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#fce7d8] font-bold text-[#a74c18]">
                  {text(r.name).charAt(0)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold">
                    {text(r.name)}
                  </span>
                  <span className="block truncate text-xs text-[#786b61]">
                    {r.messages.at(-1)?.mine
                      ? r.messages.at(-1)?.text
                      : text(r.messages.at(-1)?.text ?? "")}
                  </span>
                </span>
                {unread.includes(r.id) && (
                  <span className="size-2.5 shrink-0 rounded-full bg-[#c95700]" />
                )}
              </Link>
            ))}
          </div>
        </Panel>
        <Panel
          title={
            <span className="flex items-center gap-2">
              <ChartColumn size={22} className="text-[#c95700]" />
              {t("classPerformance")}
            </span>
          }
          action={<ViewLink href="/teacher/grades" label={t("viewAll")} />}
        >
          <p className="mb-3 text-xs text-[#786b61]">
            {className} · {t("sample")}
          </p>
          <div className="flex h-40 items-end gap-2">
            {performance.map((s) => (
              <div
                key={s.subject}
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1"
              >
                <span className="text-xs font-black">
                  {s.value === null ? "—" : `${s.value}%`}
                </span>
                <div className="relative w-full flex-1 rounded-t-lg bg-[#f6f0e5]">
                  <motion.div
                    initial={reduced ? false : { height: 0 }}
                    animate={{ height: `${s.value ?? 0}%` }}
                    transition={{ duration: reduced ? 0 : 0.5 }}
                    className="absolute inset-x-[12%] bottom-0 rounded-t-lg bg-linear-to-t from-[#c0da63] to-[#89b520]"
                  />
                </div>
                <span
                  title={text(s.subject)}
                  className="max-w-full truncate text-[10px] text-[#786b61]"
                >
                  {text(s.subject)}
                </span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel
          title={
            <span className="flex items-center gap-2">
              <CalendarDays size={22} className="text-[#c95700]" />
              {t("upcomingEvents")}
            </span>
          }
          action={<ViewLink href="/teacher/calendar" label={t("viewAll")} />}
        >
          <div className="divide-y divide-[#eee5d8]">
            {events.slice(0, 3).map((e) => (
              <div key={e.id} className="flex items-center gap-3 py-2.5">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#eff5d9] font-rounded text-xl font-bold text-[#486914]">
                  {Number(e.date.slice(-2))}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold">
                    {text(e.title)}
                  </span>
                  <span dir="ltr" className="block text-xs text-[#786b61]">
                    {e.date} · {e.time}
                  </span>
                </span>
              </div>
            ))}
            {!events.length && (
              <p className="text-sm text-[#786b61]">{t("empty")}</p>
            )}
          </div>
        </Panel>
        <Panel
          className="xl:col-span-2"
          title={
            <span className="flex items-center gap-2">
              <Zap size={22} className="text-[#c95700]" />
              {t("quickActions")}
            </span>
          }
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-5">
            {quick.map(({ label, path, icon: Icon, style }) => (
              <Link
                key={label}
                href={`/teacher${path}`}
                className={`flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl p-3 text-center text-sm font-bold hover:brightness-95 ${style}`}
              >
                <Icon size={28} strokeWidth={1.8} />
                {t(label)}
              </Link>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
