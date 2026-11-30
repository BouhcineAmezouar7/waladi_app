"use client";
import { useState } from "react";
import Image from "next/image";
import { BusFront, MapPin, Route, UsersRound } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useSchoolDemo } from "./SchoolDemoProvider";
import { Page, Panel, Pill, field, primary, useSchoolText } from "./SchoolUI";
export function TransportHome() {
  const { t } = useSchoolText();
  const { records } = useSchoolDemo();
  return (
    <Page module="tracking">
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
        {[
          {
            label: "buses",
            path: "buses",
            icon: BusFront,
            count: records.buses.length,
          },
          {
            label: "transportStaff",
            path: "staff",
            icon: UsersRound,
            count: records.transportStaff.length,
          },
          {
            label: "routes",
            path: "routes",
            icon: Route,
            count: records.routes.length,
          },
          { label: "tracking", path: "tracking", icon: MapPin, count: null },
        ].map((s) => (
          <Link
            key={s.label}
            href={`/school/transport/${s.path}`}
            className="rounded-3xl border border-[#eadfce] bg-[#fffdf9] p-6 hover:bg-[#eff5d9]"
          >
            <s.icon size={30} className="text-[#678b12]" />
            <h2 className="mt-4 font-rounded text-xl font-bold">
              {t(s.label)}
            </h2>
            {s.count !== null && (
              <p className="mt-2 text-3xl font-bold">{s.count}</p>
            )}
          </Link>
        ))}
      </div>
    </Page>
  );
}
export function TrackingPage() {
  const { t, text } = useSchoolText();
  const { records } = useSchoolDemo();
  const [bus, setBus] = useState("");
  const [step, setStep] = useState(0);
  const eligible = records.buses.filter((b) => b.status === "@onRoute");
  const chosen = eligible.find((b) => b.id === bus) ?? eligible[0];
  const coords = [
    [65, 155],
    [250, 85],
    [440, 115],
  ];
  return (
    <Page module="tracking">
      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Panel
          title={t("demoRoute")}
          action={
            <select
              className={`${field} w-full max-w-full sm:w-auto`}
              aria-label={t("selectBus")}
              value={chosen?.id ?? ""}
              onChange={(e) => {
                setBus(e.target.value);
                setStep(0);
              }}
            >
              {eligible.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          }
        >
          <div
            dir="ltr"
            className="relative aspect-[1.8] overflow-hidden rounded-2xl bg-[#e9efd6]"
          >
            <svg
              viewBox="0 0 500 280"
              className="size-full"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M-10 60Q100 90 200 35T510 50M30 -10L115 300M350 -10Q280 150 390 300M-10 230Q180 170 510 230M190 -10L240 300"
                stroke="#fffdf5"
                strokeWidth="23"
                fill="none"
              />
              <path
                d="M65 155C130 155 170 85 250 85S380 115 440 115"
                stroke="#85a82d"
                strokeWidth="6"
                strokeDasharray="9 10"
                strokeLinecap="round"
                fill="none"
              />
              {coords.map(([x, y], i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="9"
                  fill={i <= step ? "#678b12" : "white"}
                  stroke="#678b12"
                  strokeWidth="3"
                />
              ))}
            </svg>
            {chosen && (
              <div
                className="absolute w-[23%] -translate-x-1/2 -translate-y-[85%] motion-safe:transition-all motion-safe:duration-700"
                style={{
                  left: `${coords[step][0] / 5}%`,
                  top: `${coords[step][1] / 2.8}%`,
                }}
              >
                <Image
                  src="/images/dashboard/school/school-bus.webp"
                  alt=""
                  width={170}
                  height={112}
                  className="h-auto w-full rounded-xl"
                />
              </div>
            )}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-bold">
            {["pickup", "road", "schoolStop"].map((s, i) => (
              <span
                key={s}
                className={i === step ? "text-[#486914]" : "text-[#786b61]"}
              >
                {t(s)}
              </span>
            ))}
          </div>
        </Panel>
        <Panel title={chosen?.name ?? t("noResults")}>
          {chosen ? (
            <>
              <Pill value={chosen.status} />
              <p className="mt-5 text-sm text-[#786b61]">{t("eta")}</p>
              <p className="font-rounded text-5xl font-black text-[#678b12]">
                {t("minutes", { n: [8, 4, 0][step] })}
              </p>
              <p className="mt-5 text-sm font-bold">
                {t("driver")}: {text(chosen.driver)}
              </p>
              <p className="mt-2 text-sm">
                {t("nextStop")}: {t(step === 0 ? "pickup" : "schoolStop")}
              </p>
              <button
                className={`${primary} mt-6 w-full`}
                onClick={() => setStep((step + 1) % 3)}
              >
                {t(step === 2 ? "replay" : "step")}
              </button>
            </>
          ) : (
            <p>{t("empty")}</p>
          )}
        </Panel>
      </div>
    </Page>
  );
}
