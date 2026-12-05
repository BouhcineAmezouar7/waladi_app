"use client";

import { useEffect } from "react";

export function PwaRuntime() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    let activeTrip = false;
    const registration = navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" });
    const onTripState = (event: Event) => { activeTrip = Boolean((event as CustomEvent<{ active: boolean }>).detail?.active); };
    window.addEventListener("wladi:trip-state", onTripState);
    registration.then((value) => {
      value.addEventListener("updatefound", () => {
        const worker = value.installing;
        worker?.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller && !activeTrip) window.dispatchEvent(new CustomEvent("wladi:update-ready"));
        });
      });
    }).catch(() => undefined);
    return () => window.removeEventListener("wladi:trip-state", onTripState);
  }, []);
  return null;
}
