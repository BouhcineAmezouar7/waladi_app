"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Backpack, Check, House, Presentation, School, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";

export type AuthIntent = "login" | "register";
type AuthRole = "teacher" | "parent" | "student" | "schoolLeader";

interface AuthRoleModalProps {
  intent: AuthIntent | null;
  onClose: () => void;
}

const roles: Array<{
  id: AuthRole;
  icon: typeof Presentation;
  iconClassName: string;
  backgroundClassName: string;
  accentClassName: string;
}> = [
  {
    id: "teacher",
    icon: Presentation,
    iconClassName: "text-[#d95400]",
    backgroundClassName: "bg-[#fff0c4]",
    accentClassName: "border-[#f3c75a] bg-[#fffaf0]",
  },
  {
    id: "parent",
    icon: House,
    iconClassName: "text-[#167e9f]",
    backgroundClassName: "bg-[#d5effc]",
    accentClassName: "border-[#7fcce7] bg-[#f4fbfe]",
  },
  {
    id: "student",
    icon: Backpack,
    iconClassName: "text-[#547c0e]",
    backgroundClassName: "bg-[#eaf6c5]",
    accentClassName: "border-[#b5cf40] bg-[#f9fce9]",
  },
  {
    id: "schoolLeader",
    icon: School,
    iconClassName: "text-[#bc5b34]",
    backgroundClassName: "bg-[#fce6d7]",
    accentClassName: "border-[#efa780] bg-[#fff8f3]",
  },
];

export function AuthRoleModal({ intent, onClose }: AuthRoleModalProps) {
  const t = useTranslations("Auth");
  const reduced = useReducedMotion();
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstRoleRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [selectedRole, setSelectedRole] = useState<AuthRole | null>(null);
  const open = intent !== null;

  const closeModal = useCallback(() => {
    setSelectedRole(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => firstRoleRef.current?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [closeModal, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] grid place-items-center overflow-y-auto bg-[#211b3a]/72 px-4 py-6 backdrop-blur-[2px] sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            initial={reduced ? false : { opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 330, damping: 27 }}
            className="relative w-full max-w-[760px] overflow-hidden rounded-[30px] border border-white/80 bg-[#fffdf8] px-5 pb-7 pt-8 text-brand-ink shadow-[0_30px_90px_rgba(24,18,46,.34)] sm:rounded-[40px] sm:px-8 sm:pb-9 sm:pt-9"
          >
            <div aria-hidden="true" className="absolute -start-12 -top-16 size-40 rounded-full bg-[#eaf6c5]" />
            <div aria-hidden="true" className="absolute -end-10 -bottom-20 size-44 rounded-full bg-[#fff0c4]" />
            <button
              type="button"
              onClick={closeModal}
              aria-label={t("close")}
              className="absolute end-4 top-4 z-10 grid size-11 place-items-center rounded-full text-[#574439] transition-colors hover:bg-[#f4eadd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange sm:end-6 sm:top-5"
            >
              <X className="size-6" aria-hidden="true" />
            </button>

            <div className="relative mx-auto flex max-w-xl flex-col items-center text-center">
              <motion.div
                initial={reduced ? false : { rotate: -8, scale: 0.82 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={reduced ? { duration: 0 } : { type: "spring", delay: 0.08 }}
                className="mb-3 grid size-[66px] place-items-center rounded-[22px] bg-white shadow-[0_8px_24px_rgba(40,26,19,.09)]"
              >
                <Image src="/logo/logo-icon.svg" alt="" width={52} height={47} priority />
              </motion.div>
              <h2 id={titleId} className="font-rounded text-[clamp(1.65rem,4vw,2.2rem)] font-semibold leading-tight tracking-[-.035em]">
                {intent === "login" ? t("loginTitle") : t("registerTitle")}
              </h2>
              <p id={descriptionId} className="mt-2 max-w-md text-sm font-bold leading-relaxed text-[#715d50] sm:text-base">
                {t("chooseRole")}
              </p>
            </div>

            <div className="relative mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:grid-cols-4 sm:gap-4">
              {roles.map((role, index) => {
                const Icon = role.icon;
                const selected = selectedRole === role.id;
                return (
                  <motion.button
                    ref={index === 0 ? firstRoleRef : undefined}
                    key={role.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedRole(role.id)}
                    initial={reduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduced ? 0 : 0.25, delay: reduced ? 0 : 0.06 + index * 0.04 }}
                    whileHover={reduced ? undefined : { y: -4, rotate: index % 2 ? 0.7 : -0.7 }}
                    whileTap={reduced ? undefined : { scale: 0.97 }}
                    className={cn(
                      "group relative flex min-h-[150px] flex-col items-center justify-center rounded-[24px] border-2 border-[#ebe5e3] bg-white px-3 py-5 text-center shadow-[0_5px_0_rgba(40,26,19,.04)] transition-[border-color,background-color,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-orange sm:min-h-[172px]",
                      selected && role.accentClassName,
                    )}
                  >
                    {selected && (
                      <motion.span
                        aria-hidden="true"
                        initial={reduced ? false : { scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute end-3 top-3 grid size-6 place-items-center rounded-full bg-brand-orange text-white"
                      >
                        <Check size={14} strokeWidth={3} />
                      </motion.span>
                    )}
                    <span className={cn("grid size-[66px] place-items-center rounded-[22px] transition-transform group-hover:rotate-3", role.backgroundClassName)}>
                      <Icon className={cn("size-8", role.iconClassName)} strokeWidth={2.3} aria-hidden="true" />
                    </span>
                    <span className="mt-3 text-[15px] font-black leading-tight sm:text-base">{t(`roles.${role.id}`)}</span>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {selectedRole && (
                <motion.p
                  key={selectedRole}
                  role="status"
                  initial={reduced ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="relative mx-auto mt-5 max-w-lg rounded-2xl bg-[#f6efe6] px-4 py-3 text-center text-sm font-bold leading-relaxed text-[#654f42]"
                >
                  {t("roleSelected", { role: t(`roles.${selectedRole}`) })}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
