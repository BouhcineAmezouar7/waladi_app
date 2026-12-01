"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BusFront,
  ClipboardCheck,
  LogIn,
  LogOut,
  ScanLine,
  ShieldAlert,
  UsersRound,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { bus, stops, riders } from "@/data/attendant-dashboard";
import { useAttendantDemo } from "./AttendantDemoProvider";
import {
  Panel,
  Pill,
  ViewLink,
  primary,
  useAttendantText,
} from "./AttendantUI";
import { Counts, StopList } from "./AttendantTrip";
export function AttendantOverview() {
  const t = useAttendantText();
  const { state, stop, mode } = useAttendantDemo();
  const reduce = useReducedMotion();
  const current = stops.find((s) => s.id === stop)!;
  const actions = [
    {
      id: "boarding",
      path: "boarding",
      icon: LogIn,
      color: "bg-[#eff5d9] text-[#486914]",
    },
    {
      id: "dropOff",
      path: "drop-off",
      icon: LogOut,
      color: "bg-[#fff0cf] text-[#94500d]",
    },
    {
      id: "scan",
      path: "scan",
      icon: ScanLine,
      color: "bg-[#e2f1f8] text-[#246581]",
    },
    {
      id: "incidents",
      path: "incidents",
      icon: ShieldAlert,
      color: "bg-[#fce3de] text-[#a13a2d]",
    },
  ] as const;
  return (
    <div className="grid gap-4">
      <motion.section
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#fff0cf] to-[#eaf2cd] p-5 sm:p-8"
      >
        <div className="relative z-10 grid items-center gap-3 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs font-black text-[#536b2c]">
              {t("role")} · {bus.number}
            </p>
            <h2 className="mt-3 max-w-lg font-rounded text-[clamp(2rem,4vw,3.4rem)] font-black leading-tight">
              {t("heroTitle")}{" "}
              <span className="text-[#c95700]">{t("heroAccent")}</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#62574f]">
              {t("heroText")}
            </p>
            <Link href="/attendant/trip" className={primary + " mt-5"}>
              {t("trip")}
              <ArrowRight size={20} className="rtl:rotate-180" />
            </Link>
          </div>
          <div className="relative mx-auto flex w-full max-w-[360px] items-end justify-center">
            <span className="absolute inset-x-8 bottom-0 top-8 -z-10 rounded-[48%_52%_48%_52%] bg-[#dceba2]" />
            <motion.div
              initial={false}
              animate={reduce ? { y: 0 } : { y: [0, -5, 0] }}
              transition={{
                duration: 3,
                repeat: reduce ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="w-[75%]"
            >
              <Image
                src="/images/dashboard/attendant/bus.svg"
                alt=""
                width={330}
                height={240}
                className="h-auto w-full object-contain"
              />
            </motion.div>
            <Image
              src="/images/dashboard/attendant/transport.webp"
              alt=""
              width={120}
              height={145}
              className="-ms-12 w-[36%] rounded-2xl object-contain"
            />
          </div>
        </div>
      </motion.section>
      <Counts />
      <div className="grid gap-4 xl:grid-cols-[1.15fr_1fr]">
        <Panel
          title={t("currentStop")}
          action={<ViewLink href="/attendant/trip" label={t("trip")} />}
        >
          <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-[#eff5d9] p-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-white text-[#678b12]">
              <BusFront size={30} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#526e17]">
                {bus.route} · {t(state.direction)}
              </p>
              <h3 className="mt-1 font-rounded text-xl font-black">
                {state.phase === "finished" ? t("finished") : t(current.name)}
              </h3>
              <p className="mt-1 text-xs font-bold">
                {t(`phase.${state.phase}`)} · {t(mode)}
              </p>
            </div>
            <Pill>
              {state.direction === "morning" ? current.time : current.afternoon}
            </Pill>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#f7f1e7] p-3">
              <UsersRound size={22} />
              <p className="mt-2 text-2xl font-black">{riders.length}</p>
              <p className="text-xs font-bold">{t("students")}</p>
            </div>
            <div className="rounded-xl bg-[#f7f1e7] p-3">
              <ClipboardCheck size={22} />
              <p className="mt-2 text-2xl font-black">{bus.capacity}</p>
              <p className="text-xs font-bold">{t("capacity")}</p>
            </div>
          </div>
        </Panel>
        <Panel title={t("quickActions")}>
          <div className="grid grid-cols-2 gap-3">
            {actions.map((a) => (
              <Link
                key={a.id}
                href={`/attendant/${a.path}`}
                className={`flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl p-3 text-center text-sm font-bold transition-transform motion-safe:hover:-translate-y-0.5 ${a.color}`}
              >
                <a.icon size={29} />
                {t(a.id)}
              </Link>
            ))}
          </div>
        </Panel>
        <Panel title={t("stops")}>
          <StopList />
        </Panel>
        <Panel
          title={t("recentActivity")}
          action={<ViewLink href="/attendant/history" label={t("history")} />}
        >
          <div className="grid gap-2">
            {state.events.slice(0, 5).map((e) => (
              <div
                key={e.id}
                className="flex items-center justify-between gap-2 rounded-xl bg-[#f7f1e7] p-3"
              >
                <span className="text-sm font-bold">
                  {riders.find((r) => r.id === e.riderId)?.id.toUpperCase()} ·{" "}
                  {t(stops.find((s) => s.id === e.stop)!.name)}
                </span>
                <Pill>{t(`riderStatus.${e.status}`)}</Pill>
              </div>
            ))}
            {!state.events.length && (
              <p className="rounded-xl bg-[#f7f1e7] p-4 text-sm text-[#786b61]">
                {t("noActivity")}
              </p>
            )}
          </div>
        </Panel>
      </div>
    </div>
  );
}
