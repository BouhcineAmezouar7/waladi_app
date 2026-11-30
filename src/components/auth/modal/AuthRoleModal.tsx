"use client";

import { useCallback, useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { authRoles } from "@/data/auth";
import type { AuthIntent } from "@/types/auth";
import { AuthRoleCard } from "./AuthRoleCard";

interface AuthRoleModalProps {
  intent: AuthIntent | null;
  onClose: () => void;
}

export function AuthRoleModal({ intent, onClose }: AuthRoleModalProps) {
  const t = useTranslations("Auth");
  const router = useRouter();
  const reduced = useReducedMotion();
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const open = intent !== null;
  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement as HTMLElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => firstRef.current?.focus(), 80);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") return close();
      if (event.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])',
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      previousFocus.current?.focus();
    };
  }, [close, open]);

  const primary = authRoles.filter((role) => role.id !== "transport");
  const transport = authRoles.find((role) => role.id === "transport");
  function select(role: (typeof authRoles)[number]) {
    const path = intent === "register" ? role.registerPath : role.loginPath;
    close();
    router.push(path);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] grid items-start justify-items-center overflow-y-auto bg-[#231b35]/75 px-3 py-5 backdrop-blur-sm xl:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) =>
            event.target === event.currentTarget && close()
          }
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 320, damping: 28 }
            }
            className="relative max-h-[calc(100dvh-2.5rem)] w-full max-w-[920px] overflow-y-auto rounded-[30px] bg-[#fffdf8] p-4 shadow-[0_32px_100px_rgba(20,15,35,.35)] sm:p-8"
          >
            <div className="pointer-events-none absolute -start-16 -top-20 size-48 rounded-full bg-[#eaf6c5]" />
            <button
              type="button"
              onClick={close}
              aria-label={t("close")}
              className="absolute end-4 top-4 z-20 grid size-11 place-items-center rounded-full bg-white/80 text-[#281a13] hover:bg-[#fff0df] focus-visible:outline-2 focus-visible:outline-[#ff7900]"
            >
              <X />
            </button>
            <div className="relative text-center">
              <Image
                src="/logo/logo-icon.svg"
                alt=""
                width={56}
                height={50}
                className="mx-auto"
              />
              <p className="mt-2 text-xs font-black uppercase tracking-[.17em] text-[#be5508] rtl:tracking-normal">
                {intent === "login" ? t("welcomeBack") : t("welcome")}
              </p>
              <h2
                id={titleId}
                className="mt-1 font-display text-[clamp(1.8rem,4vw,3rem)] font-extrabold leading-tight tracking-[-.04em] rtl:tracking-normal"
              >
                {intent === "login" ? t("loginTitle") : t("registerTitle")}
              </h2>
              <p
                id={descriptionId}
                className="mx-auto mt-2 max-w-xl text-sm font-semibold text-[#756357] sm:text-base"
              >
                {t("chooseRole")}
              </p>
            </div>
            <div className="relative mt-6 grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 lg:grid-cols-4">
              {primary.map((role, index) => (
                <AuthRoleCard
                  key={role.id}
                  role={role}
                  title={t(`roles.${role.id}.title`)}
                  description={t(`roles.${role.id}.description`)}
                  onSelect={() => select(role)}
                  buttonRef={index === 0 ? firstRef : undefined}
                />
              ))}
              {transport && (
                <AuthRoleCard
                  role={transport}
                  title={t("roles.transport.title")}
                  description={t("roles.transport.description")}
                  compact
                  onSelect={() => select(transport)}
                />
              )}
            </div>
            <p className="relative mt-5 text-center text-xs font-bold text-[#89766a]">
              {intent === "register" ? t("invitationNote") : t("demoNotice")}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
