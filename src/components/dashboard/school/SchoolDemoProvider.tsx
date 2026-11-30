"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { initialSchoolRecords, initialThreads, type SchoolModule, type SchoolRecord } from "@/data/school-dashboard";

type Records = Record<SchoolModule, SchoolRecord[]>;
type Attendance = Record<string, Record<string, string>>;
function useSchoolState() {
  const [records, setRecords] = useState<Records>(initialSchoolRecords);
  const [attendance, setAttendance] = useState<Attendance>({ "2026-11-30": { "students-1": "@present", "students-2": "@present", "students-3": "@absent", "students-4": "@late" } });
  const [threads, setThreads] = useState(initialThreads);
  const [unread, setUnread] = useState(["1", "2", "3"]);
  const [preferences, setPreferences] = useState({ name: "Lycée Al Manar", email: "school@example.ma", notifications: true });
  function upsert(module: SchoolModule, record: SchoolRecord) {
    setRecords(old => ({ ...old, [module]: old[module].some(r => r.id === record.id) ? old[module].map(r => r.id === record.id ? record : r) : [...old[module], record] }));
  }
  function remove(module: SchoolModule, id: string) {
    setRecords(old => ({ ...old, [module]: old[module].filter(r => r.id !== id) }));
  }
  function reply(id: string, text: string) {
    setThreads(old => old.map(thread => thread.id === id ? { ...thread, messages: [...thread.messages, { text, mine: true }] } : thread));
  }
  return { records, upsert, remove, attendance, setAttendance, threads, reply, unread, setUnread, preferences, setPreferences };
}
const SchoolContext = createContext<ReturnType<typeof useSchoolState> | null>(null);
export function SchoolDemoProvider({ children }: { children: ReactNode }) {
  const value = useSchoolState();
  return <SchoolContext.Provider value={value}>{children}</SchoolContext.Provider>;
}
export function useSchoolDemo() {
  const context = useContext(SchoolContext);
  if (!context) throw new Error("SchoolDemoProvider is required");
  return context;
}
