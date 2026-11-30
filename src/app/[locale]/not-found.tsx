import { ArrowRight, House, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { NotFoundArtwork } from "@/components/errors/NotFoundArtwork";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <main
      id="top"
      className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-[#fbf7f0] text-[#281a13]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-40 -top-52 -z-10 size-[480px] rounded-full bg-[#eaf6c5]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -end-44 -z-10 size-[520px] rounded-full bg-[#fff0c4]/70"
      />

      <header className="flex items-center justify-between gap-4 px-5 py-6 sm:px-10 lg:px-[6vw]">
        <BrandLogo />
        <span
          className="rounded-full border border-[#e6dac9] bg-[#fffdf8] px-4 py-2 text-xs font-bold text-[#62574f]"
          dir="ltr"
        >
          404
        </span>
      </header>

      <div className="grid flex-1 content-center items-center gap-4 px-5 pb-10 sm:px-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-8 lg:px-[6vw] lg:py-8">
        <div className="order-2 min-w-0 text-center lg:order-1 lg:text-start">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#eaf3c5] px-4 py-2 text-xs font-extrabold text-[#4d6918] ltr:tracking-wider">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-[#88a92c]"
            />
            {t("eyebrow")}
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.4vw,5.5rem)] font-extrabold leading-[1.08] ltr:tracking-[-.045em] rtl:leading-[1.35]">
            {t("title")} {" "}
            <span className="relative block text-[#c95700]">
              {t("highlight")}
              <svg
                aria-hidden="true"
                viewBox="0 0 350 16"
                preserveAspectRatio="none"
                fill="none"
                className="mx-auto mt-1 h-3 w-3/4 max-w-[350px] text-[#b6cf38] lg:ms-0 lg:me-auto"
              >
                <path
                  d="M4 11Q90 0 170 8T346 5"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#62574f] sm:text-lg lg:ms-0 lg:me-auto">
            {t("description")}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link
              href="/"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#c95700] px-6 font-extrabold text-white shadow-[0_5px_0_#eed0ad] transition-colors hover:bg-[#ad4900] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c95700] sm:w-auto"
            >
              <House size={19} aria-hidden="true" />
              {t("backHome")}
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="rtl:rotate-180 motion-safe:transition-transform motion-safe:ltr:group-hover:translate-x-1 motion-safe:rtl:group-hover:-translate-x-1"
              />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-[#dbcbb7] bg-[#fffdf8] px-6 font-extrabold transition-colors hover:bg-[#fff0c4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c95700] sm:w-auto"
            >
              <Mail size={18} aria-hidden="true" />
              {t("contact")}
            </Link>
          </div>
        </div>

        <div className="order-1 min-w-0 lg:order-2">
          <NotFoundArtwork />
        </div>
      </div>

      <footer className="px-5 pb-6 text-center text-xs font-semibold text-[#79695c] sm:text-sm">
        {t("footer")}
      </footer>
    </main>
  );
}
