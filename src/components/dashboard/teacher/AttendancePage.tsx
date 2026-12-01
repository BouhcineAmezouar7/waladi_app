"use client";
import { useState } from "react";
import { CalendarCheck, CheckCircle2, Clock3, XCircle } from "lucide-react";
import {
  classes,
  students,
  demoDate,
  type AttendanceStatus,
} from "@/data/teacher-dashboard";
import { useTeacherDemo } from "./TeacherDemoProvider";
import {
  Page,
  Panel,
  field,
  secondary,
  primary,
  useTeacherText,
} from "./TeacherUI";
const states = [
  { id: "present", icon: CheckCircle2, color: "bg-[#eaf3c5] text-[#486914]" },
  { id: "late", icon: Clock3, color: "bg-[#fff0cf] text-[#94500d]" },
  { id: "absent", icon: XCircle, color: "bg-[#fce3de] text-[#a13a2d]" },
] as const;
export function AttendancePage() {
  const { t, text } = useTeacherText();
  const { attendance, mark } = useTeacherDemo();
  const [classId, setClassId] = useState<string>(classes[0].id);
  const [date, setDate] = useState(demoDate);
  const [saved, setSaved] = useState(false);
  const list = students.filter((s) => s.classId === classId);
  const day = attendance[date] ?? {};
  function record(ids: string[], status: AttendanceStatus) {
    mark(date, ids, status);
    setSaved(false);
  }
  return (
    <Page module="attendance">
      <Panel>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold">
            {t("selectClass")}
            <select
              className={field}
              value={classId}
              onChange={(e) => {
                setClassId(e.target.value);
                setSaved(false);
              }}
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {text(c.name)}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-bold">
            {t("date")}
            <input
              type="date"
              dir="ltr"
              className={field}
              value={date}
              onChange={(e) => {
                if (e.target.value) setDate(e.target.value);
                setSaved(false);
              }}
            />
          </label>
        </div>
      </Panel>
      <div className="grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 md:grid-cols-4">
        {states.map((s) => (
          <div key={s.id} className={`rounded-2xl p-4 ${s.color}`}>
            <s.icon size={22} />
            <p className="mt-2 font-rounded text-3xl font-black">
              {list.filter((p) => day[p.id] === s.id).length}
            </p>
            <p className="text-sm font-bold">{t(s.id)}</p>
          </div>
        ))}
        <div className="rounded-2xl bg-[#eee7fa] p-4 text-[#69468c]">
          <CalendarCheck size={22} />
          <p className="mt-2 font-rounded text-3xl font-black">
            {list.filter((p) => !day[p.id]).length}
          </p>
          <p className="text-sm font-bold">{t("unmarked")}</p>
        </div>
      </div>
      <Panel
        title={t("students")}
        action={
          <button
            className={secondary}
            onClick={() =>
              record(
                list.map((s) => s.id),
                "present",
              )
            }
          >
            {t("markAll")}
          </button>
        }
      >
        <div className="divide-y divide-[#eadfce]">
          {list.map((s) => (
            <div
              key={s.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <div>
                <p className="font-bold">{text(s.name)}</p>
                <p className="text-xs text-[#786b61]">
                  {t(day[s.id] ?? "unmarked")}
                </p>
              </div>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={text(s.name)}
              >
                {states.map((state) => (
                  <button
                    key={state.id}
                    type="button"
                    aria-pressed={day[s.id] === state.id}
                    onClick={() => record([s.id], state.id)}
                    className={`flex min-h-10 items-center gap-1.5 rounded-xl border px-3 text-sm font-bold ${day[s.id] === state.id ? state.color + " border-current" : "border-[#e5daca] bg-white text-[#786b61]"}`}
                  >
                    <state.icon size={16} />
                    {t(state.id)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
          {saved && (
            <span role="status" className="text-sm font-bold text-[#486914]">
              {t("attendanceSaved")}
            </span>
          )}
          <button className={primary} onClick={() => setSaved(true)}>
            {t("save")}
          </button>
        </div>
      </Panel>
    </Page>
  );
}
