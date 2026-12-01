"use client";
import { createContext, useContext, useReducer, type ReactNode } from "react";
import {
  riders,
  itinerary,
  actionAt,
  eligibleAt,
  initialHistory,
  notifications,
  type Direction,
  type Phase,
  type RiderStatus,
  type Trip,
  type Incident,
  type IncidentKind,
  type JourneyEvent,
} from "@/data/attendant-dashboard";
type Feedback =
  | "blocked"
  | "wrongStop"
  | "invalidCode"
  | "alreadyRecorded"
  | "confirmed"
  | "unresolved"
  | "incidentSaved"
  | "emptyIncident"
  | "modeMismatch";
type State = {
  direction: Direction;
  phase: Phase;
  index: number;
  statuses: Record<string, RiderStatus>;
  events: JourneyEvent[];
  history: Trip[];
  incidents: Incident[];
  unread: string[];
  alerts: boolean;
  feedback: Feedback | null;
};
type Action =
  | { type: "direction"; value: Direction }
  | { type: "start" | "arrive" | "advance" | "reset" | "clear" | "readAll" }
  | { type: "record"; id: string; status: RiderStatus }
  | { type: "scan"; code: string; mode: "boarding" | "dropOff" }
  | { type: "incident"; kind: IncidentKind; description: string }
  | { type: "read"; id: string }
  | { type: "alerts"; value: boolean };
const fresh = (): Record<string, RiderStatus> =>
  Object.fromEntries(riders.map((r) => [r.id, "waiting"] as const));
const initial: State = {
  direction: "morning",
  phase: "ready",
  index: 0,
  statuses: fresh(),
  events: [],
  history: initialHistory,
  incidents: [],
  unread: notifications.map((n) => n.id),
  alerts: true,
  feedback: null,
};
function feedback(s: State, value: Feedback): State {
  return { ...s, feedback: value };
}
function record(s: State, id: string, status: RiderStatus): State {
  if (s.phase !== "stopped") return feedback(s, "blocked");
  const stop = itinerary(s.direction)[s.index];
  const rider = riders.find((r) => r.id === id);
  if (!rider || !eligibleAt(rider, stop)) return feedback(s, "wrongStop");
  const mode = actionAt(s.direction, stop);
  const previous = s.statuses[id];
  if (
    mode === "boarding"
      ? status !== "onboard" && status !== "noShow"
      : status !== "handedOver"
  )
    return feedback(s, "modeMismatch");
  if (mode === "boarding" ? previous !== "waiting" : previous !== "onboard")
    return feedback(s, "alreadyRecorded");
  return {
    ...s,
    statuses: { ...s.statuses, [id]: status },
    events: [
      {
        id: `E-${s.events.length + 1}`,
        riderId: id,
        status,
        stop,
        time: `2026-11-30T${s.direction === "morning" ? "07:00:00" : "16:00:00"}+01:00`,
      },
      ...s.events,
    ],
    feedback: "confirmed",
  };
}
function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "direction":
      return s.phase === "ready"
        ? { ...s, direction: a.value, feedback: null }
        : s;
    case "start":
      return s.phase === "ready"
        ? { ...s, phase: "moving", feedback: null }
        : s;
    case "arrive":
      return s.phase === "moving"
        ? { ...s, phase: "stopped", feedback: null }
        : s;
    case "record":
      return record(s, a.id, a.status);
    case "scan": {
      if (s.phase !== "stopped") return feedback(s, "blocked");
      const stop = itinerary(s.direction)[s.index];
      if (actionAt(s.direction, stop) !== a.mode)
        return feedback(s, "modeMismatch");
      const rider = riders.find((r) => r.code === a.code.trim().toUpperCase());
      return rider
        ? record(s, rider.id, a.mode === "boarding" ? "onboard" : "handedOver")
        : feedback(s, "invalidCode");
    }
    case "advance": {
      if (s.phase !== "stopped") return feedback(s, "blocked");
      const stop = itinerary(s.direction)[s.index];
      const mode = actionAt(s.direction, stop);
      const unresolved = riders.some(
        (r) =>
          eligibleAt(r, stop) &&
          (mode === "boarding"
            ? s.statuses[r.id] === "waiting"
            : s.statuses[r.id] === "onboard"),
      );
      if (unresolved) return feedback(s, "unresolved");
      if (s.index < 3)
        return { ...s, index: s.index + 1, phase: "moving", feedback: null };
      if (
        Object.values(s.statuses).some(
          (v) => v === "onboard" || v === "waiting",
        )
      )
        return feedback(s, "unresolved");
      const handedOver = Object.values(s.statuses).filter(
        (v) => v === "handedOver",
      ).length;
      const noShow = Object.values(s.statuses).filter(
        (v) => v === "noShow",
      ).length;
      return {
        ...s,
        phase: "finished",
        feedback: null,
        history: [
          {
            id: `T-demo-${s.history.length + 1}`,
            date: "2026-11-30",
            direction: s.direction,
            boarded: handedOver,
            handedOver,
            noShow,
          },
          ...s.history,
        ],
      };
    }
    case "reset":
      return s.phase === "finished"
        ? {
            ...s,
            phase: "ready",
            index: 0,
            statuses: fresh(),
            events: [],
            feedback: null,
          }
        : s;
    case "incident":
      return s.phase === "moving"
        ? feedback(s, "blocked")
        : !a.description.trim()
          ? feedback(s, "emptyIncident")
          : {
              ...s,
              incidents: [
                {
                  id: `I-${s.incidents.length + 1}`,
                  kind: a.kind,
                  description: a.description.trim(),
                  time: "2026-11-30",
                },
                ...s.incidents,
              ],
              feedback: "incidentSaved",
            };
    case "read":
      return { ...s, unread: s.unread.filter((id) => id !== a.id) };
    case "readAll":
      return { ...s, unread: [] };
    case "alerts":
      return { ...s, alerts: a.value };
    case "clear":
      return { ...s, feedback: null };
    default:
      return s;
  }
}
const Context = createContext<ReturnType<typeof useModel> | null>(null);
function useModel() {
  const [state, dispatch] = useReducer(reducer, initial);
  const stop = itinerary(state.direction)[state.index];
  const mode = actionAt(state.direction, stop);
  const counts = { waiting: 0, onboard: 0, handedOver: 0, noShow: 0 };
  for (const status of Object.values(state.statuses)) counts[status]++;
  return { state, dispatch, stop, mode, counts };
}
export function AttendantDemoProvider({ children }: { children: ReactNode }) {
  const model = useModel();
  return <Context.Provider value={model}>{children}</Context.Provider>;
}
export function useAttendantDemo() {
  const model = useContext(Context);
  if (!model) throw new Error("AttendantDemoProvider missing");
  return model;
}
