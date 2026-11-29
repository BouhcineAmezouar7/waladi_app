"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { navigation } from "@/data/landing";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { AppButton } from "@/components/ui/AppButton";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(navigation[0]?.id ?? "top");
  const reduced = useReducedMotion();

  useEffect(() => {
    const syncHash = () => {
      setActive(window.location.hash.slice(1) || navigation[0]?.id || "top");
      setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const media = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (media.matches) setOpen(false);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("keydown", onKey);
    media.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onResize);
    };
  }, []);
  function selectSection(id: string) {
    setActive(id);
    setOpen(false);
  }

  return (
    <header className="relative z-50 w-full bg-[#fbf7f0] text-[#281a13]">
      <div className="relative flex min-h-[82px] w-full items-center justify-between gap-5 px-5 sm:px-9 lg:min-h-[102px] lg:px-[5.5vw] 2xl:px-[6vw]">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.4 }}
          className="shrink-0"
        >
          <BrandLogo />
        </motion.div>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-[clamp(1rem,2.5vw,2.75rem)] lg:flex"
        >
          {navigation.map((item, i) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActive(item.id)}
              aria-current={active === item.id ? "location" : undefined}
              initial={reduced ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduced ? 0 : 0.35,
                delay: reduced ? 0 : 0.05 * i,
              }}
              className="relative whitespace-nowrap py-3 text-[15px] font-extrabold transition-colors hover:text-[#c95700] focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c95700] xl:text-base"
            >
              {item.label}
              {active === item.id && (
                <motion.svg
                  aria-hidden="true"
                  layoutId={reduced ? undefined : "wladi-nav-underline"}
                  className="absolute inset-x-0 -bottom-0.5 h-[7px] w-full"
                  viewBox="0 0 100 12"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M3 7Q15-2 27 7T51 7T75 7T97 6"
                    fill="none"
                    stroke="#b4ce27"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={reduced ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: reduced ? 0 : 0.4 }}
                  />
                </motion.svg>
              )}
            </motion.a>
          ))}
        </nav>
        <AppButton className="group hidden min-h-[54px] shrink-0 bg-[#df5d00] px-6 text-[15px] shadow-[0_6px_0_#f3d5aa] hover:bg-[#c95000] hover:shadow-[0_3px_0_#f3d5aa] motion-reduce:transform-none lg:inline-flex xl:px-7 xl:text-base">
          Get Started{" "}
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
        </AppButton>
        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="wladi-mobile-nav"
          onClick={() => setOpen(!open)}
          className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[#ecdcc9] bg-white text-[#281a13] shadow-[0_4px_0_#f0e2d4] focus-visible:outline-2 focus-visible:outline-[#c95700] lg:hidden"
        >
          <motion.span
            key={open ? "close" : "menu"}
            initial={reduced ? false : { rotate: -20, opacity: 0.5 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.nav
              id="wladi-mobile-nav"
              aria-label="Mobile navigation"
              initial={reduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }
              }
              transition={{ duration: reduced ? 0 : 0.22 }}
              className="absolute inset-x-0 top-[calc(100%+12px)] z-50 max-h-[calc(100dvh-120px)] origin-top overflow-y-auto rounded-[28px] border border-[#eadfce] bg-[#fffdf8] p-4 shadow-[0_16px_40px_#281a131c] sm:p-5 xl:hidden"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[#eee3d4] px-3 pb-3">
                <span className="text-xs font-black tracking-[.14em] text-[#76604b]">
                  EXPLORE WLADI
                </span>
                <span aria-hidden="true" className="text-lg text-[#df7900]">
                  ✦
                </span>
              </div>
              <div className="grid gap-1 sm:grid-cols-2">
                {navigation.map((item, i) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => selectSection(item.id)}
                    aria-current={active === item.id ? "location" : undefined}
                    initial={reduced ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.23,
                      delay: reduced ? 0 : i * 0.035,
                    }}
                    className={`group flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-[15px] font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-[#c95700] ${active === item.id ? "bg-[#eaf4c3] text-[#405d0b]" : "hover:bg-[#fff0dd]"}`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-[#9a795e] transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                    />
                  </motion.a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={() => selectSection("contact")}
                className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c94e00] px-5 font-extrabold text-white transition-colors hover:bg-[#b74400] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c95700]"
              >
                Get Started <ArrowRight size={18} />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
