"use client";
import { useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Clock3,
  UsersRound,
  XCircle,
} from "lucide-react";
import { useSchoolDemo } from "./SchoolDemoProvider";
import { Page, Panel, Table, field, primary, useSchoolText } from "./SchoolUI";
export function AttendancePage() {
  const { t, text } = useSchoolText();
  const { records, attendance, setAttendance } = useSchoolDemo();
  const [date, setDate] = useState("2026-11-30");
  const [group, setGroup] = useState("");
  const [notice, setNotice] = useState(false);
  const list = records.students.filter((s) => !group || s.class === group);
  const daily = attendance[date] ?? {};
  const statuses = ["@present", "@absent", "@late"];
  function update(id: string, value: string) {
    setAttendance((old) => ({ ...old, [date]: { ...old[date], [id]: value } }));
    setNotice(true);
  }
  return (
    <Page module="attendance">
      <div className="grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "students",
            value: list.length,
            icon: UsersRound,
            color: "bg-[#f0f5d9]",
          },
          {
            label: "present",
            value: list.filter((s) => daily[s.id] === "@present").length,
            icon: CheckCircle2,
            color: "bg-[#eaf5ce]",
          },
          {
            label: "absent",
            value: list.filter((s) => daily[s.id] === "@absent").length,
            icon: XCircle,
            color: "bg-[#fce7e0]",
          },
          {
            label: "late",
            value: list.filter((s) => daily[s.id] === "@late").length,
            icon: Clock3,
            color: "bg-[#fff0cf]",
          },
        ].map((s) => (
          <div key={s.label} className={`rounded-2xl p-4 ${s.color}`}>
            <s.icon size={22} />
            <p className="mt-2 font-rounded text-3xl font-bold">{s.value}</p>
            <p className="text-sm">{t(s.label)}</p>
          </div>
        ))}
      </div>
      <Panel
        title={t("attendanceOverview")}
        action={
          <button
            type="button"
            className={primary}
            disabled={!date || !list.length}
            onClick={() => {
              setAttendance((old) => ({
                ...old,
                [date]: {
                  ...old[date],
                  ...Object.fromEntries(list.map((s) => [s.id, "@present"])),
                },
              }));
              setNotice(true);
            }}
          >
            <CalendarCheck size={18} />
            {t("markPresent")}
          </button>
        }
      >
        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-bold">
            {t("selectedDate")}
            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setNotice(false);
              }}
              className={field}
            />
          </label>
          <label className="grid gap-1 text-sm font-bold">
            {t("selectClass")}
            <select
              className={field}
              value={group}
              onChange={(e) => setGroup(e.target.value)}
            >
              <option value="">{t("allClasses")}</option>
              {[...new Set(records.students.map((s) => s.class))].map((c) => (
                <option key={c} value={c}>
                  {text(c)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <Table
          head={[t("student"), t("class"), t("status")]}
          rows={list.map((s) => [
            text(s.name),
            text(s.class),
            <select
              key={s.id}
              disabled={!date}
              aria-label={`${text(s.name)} ${t("status")}`}
              className={field}
              value={daily[s.id] ?? ""}
              onChange={(e) => update(s.id, e.target.value)}
            >
              <option value="">—</option>
              {statuses.map((v) => (
                <option key={v} value={v}>
                  {text(v)}
                </option>
              ))}
            </select>,
          ])}
        />
        {notice && (
          <p role="status" className="mt-4 text-sm font-bold text-[#486914]">
            {t("attendanceSaved")}
          </p>
        )}
      </Panel>
    </Page>
  );
}
