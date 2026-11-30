"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { parentUpdates } from "@/data/parent-dashboard";

type Preferences = { transport: boolean; academic: boolean; messages: boolean };
function useDemoState() {
  const [read, setRead] = useState<string[]>([]);
  const [preferences, setPreferences] = useState<Preferences>({ transport: false, academic: false, messages: false });
  const unread = parentUpdates.length - read.length;
  function markRead(id: string) { setRead(old => old.includes(id) ? old : [...old, id]); }
  function markAllRead() { setRead(parentUpdates.map(item => item.id)); }
  function setAllPreferences(enabled: boolean) { setPreferences({transport: enabled, academic: enabled, messages: enabled}); }
  return { read, unread, markRead, markAllRead, preferences, setPreferences, setAllPreferences };
}
const DemoContext = createContext<ReturnType<typeof useDemoState> | null>(null);
export function ParentDemoProvider({children}: {children: ReactNode}) {
  const value = useDemoState();
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}
export function useParentDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("ParentDemoProvider is required");
  return value;
}
