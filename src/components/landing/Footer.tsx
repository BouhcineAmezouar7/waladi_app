import { useTranslations } from "next-intl";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

type FooterGroup = { title: string; links: { label: string; id: string }[] };

export function Footer() {
  const t = useTranslations("Footer");
  const footerGroups = t.raw("groups") as FooterGroup[];
  return (
    <footer className="relative overflow-hidden bg-[#f5eee4] px-5 pb-6 pt-14 sm:px-8 sm:pt-16 lg:px-12 xl:px-20">
      <div className="grid gap-10 border-b border-[#ddcfc1] pb-12 lg:grid-cols-[1.4fr_2fr] lg:gap-20">
        <div>
          <BrandLogo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-muted">
            {t("description")}
          </p>
          <LanguageSwitcher className="mt-6" />
        </div>
        <div className="grid grid-cols-1 gap-8 min-[390px]:grid-cols-2 sm:grid-cols-3">
          {footerGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <b className="font-rounded text-base">{group.title}</b>
              {group.links.map((link, index) => (
                <a
                  key={`${link.label}-${index}`}
                  href={`#${link.id}`}
                  className="text-sm text-brand-muted transition-colors hover:text-brand-orange"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between gap-3 pt-5 text-xs text-brand-muted sm:flex-row sm:items-center">
        <span>{t("copyright")}</span>
        <span
          className="font-rounded tracking-[.3em] text-brand-orange rtl:tracking-normal"
          aria-hidden="true"
        >
          {t("motto")}
        </span>
      </div>
      <span
        className="absolute -right-12 -top-14 size-40 rounded-full bg-[#e6f4b8]"
        aria-hidden="true"
      />
    </footer>
  );
}
