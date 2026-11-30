"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import type { FAQItem } from "@/types/landing";
import {
  SectionEyebrow,
  SectionTitle,
} from "@/components/ui/SectionTypography";
import { FloatingArtwork } from "@/components/ui/FloatingArtwork";
import { cn } from "@/lib/cn";

export function FAQSection() {
  const t = useTranslations("FAQ");
  const faqs = t.raw("items") as FAQItem[];
  const [open, setOpen] = useState(0);
  const reduced = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative overflow-hidden bg-[#fffaf1] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 xl:px-20 xl:py-28"
    >
      <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-14">
        <div className="relative min-h-[330px] pb-36 sm:min-h-[390px] sm:pb-44 lg:sticky lg:top-28 lg:min-h-[540px] lg:pb-48 lg:self-start">
          <SectionEyebrow>{t("eyebrow")}</SectionEyebrow>
          <SectionTitle
            id="faq-title"
            className="max-w-[620px] text-[clamp(44px,5.3vw,76px)]"
          >
            {t("title")} <span>{t("titleAccent")}</span>
          </SectionTitle>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-brand-muted">
            {t("description")}
          </p>
          <FloatingArtwork
            className="absolute bottom-0 start-0 h-56 w-64 -rotate-6 sm:h-64 sm:w-80"
            delay={0.4}
            duration={4.6}
          >
            <Image
              src="/images/services/speech-bubbles.png"
              alt={t("artAlt")}
              fill
              className="object-contain"
              sizes="320px"
            />
          </FloatingArtwork>
          <span
            className="absolute bottom-20 left-64 hidden rotate-[-15deg] font-rounded text-6xl text-[#a3c72b] sm:block"
            aria-hidden="true"
          >
            ↝
          </span>
        </div>
        <div className="grid content-start gap-3">
          {faqs.map((faq, index) => {
            const expanded = open === index;
            return (
              <article
                key={faq.question}
                className={cn(
                  "overflow-hidden rounded-[18px_18px_18px_6px] border bg-white transition-shadow",
                  expanded
                    ? "border-[#f3af72] shadow-[0_14px_30px_rgba(82,52,24,.09)]"
                    : "border-[#e9ded1]",
                )}
              >
                <button
                  className="flex min-h-16 w-full items-center gap-4 px-4 py-3 text-start sm:px-5"
                  type="button"
                  onClick={() => setOpen(expanded ? -1 : index)}
                  aria-expanded={expanded}
                >
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-xl font-display text-sm font-extrabold",
                      expanded
                        ? "bg-brand-orange text-white"
                        : index % 2
                          ? "bg-[#e8f3bd] text-[#547515]"
                          : "bg-[#fff0ce] text-[#9a5300]",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-rounded text-base font-bold text-brand-ink sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={cn(
                      "shrink-0 transition-transform",
                      expanded && "rotate-180 text-brand-orange",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        reduced
                          ? { display: "none" }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: reduced ? 0 : 0.22 }}
                    >
                      <p className="border-t border-[#f0e7dc] px-5 pb-5 pt-4 text-sm leading-relaxed text-brand-muted sm:ps-[76px] sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
