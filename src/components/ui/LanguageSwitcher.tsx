"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Globe2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

const languages: AppLocale[] = ["fr", "en", "ar"];

interface LanguageSwitcherProps {
  className?: string;
  compact?: boolean;
}

export function LanguageSwitcher({ className, compact = false }: LanguageSwitcherProps) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("Common");
  const pathname = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  function switchLocale(nextLocale: AppLocale) {
    if (nextLocale === locale) return setOpen(false);
    const query = window.location.search;
    const hash = window.location.hash;
    router.replace(`${pathname}${query}${hash}`, {
      locale: nextLocale,
      scroll: false,
    });
    setOpen(false);
  }

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? t("closeLanguageMenu") : t("switchLanguage")}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={cn(
          "inline-flex min-h-11 items-center gap-2 rounded-full border border-[#dfd1c2] bg-white/80 px-3.5 text-sm font-extrabold text-brand-ink transition-colors hover:border-brand-orange hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange",
          compact && "px-3",
        )}
      >
        <Globe2 size={17} aria-hidden="true" />
        <span>{compact ? t(`shortLanguages.${locale}`) : t(`languages.${locale}`)}</span>
        <ChevronDown size={15} aria-hidden="true" className={cn("transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label={t("language")}
            initial={reduced ? false : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.16 }}
            className="absolute end-0 top-[calc(100%+8px)] z-[70] min-w-40 overflow-hidden rounded-2xl border border-[#e7dacb] bg-[#fffdf8] p-1.5 shadow-[0_18px_40px_#281a1324]"
          >
            {languages.map((language) => {
              const selected = language === locale;
              return (
                <button
                  key={language}
                  type="button"
                  role="option"
                  lang={language}
                  dir={language === "ar" ? "rtl" : "ltr"}
                  aria-selected={selected}
                  onClick={() => switchLocale(language)}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-start text-sm font-bold transition-colors hover:bg-[#fff0dd] focus-visible:outline-2 focus-visible:outline-brand-orange",
                    selected && "bg-[#eaf4c3] text-[#405d0b]",
                  )}
                >
                  <span>{t(`languages.${language}`)}</span>
                  {selected && <Check size={16} aria-hidden="true" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
