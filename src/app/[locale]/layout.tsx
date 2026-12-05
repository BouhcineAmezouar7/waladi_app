import type { Metadata } from "next";
import {
  Alexandria,
  Fredoka,
  Fraunces,
  Nunito,
  Tajawal,
} from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  intlFormats,
  intlReferenceDate,
  intlTimeZone,
} from "@/i18n/config";
import { routing, type AppLocale } from "@/i18n/routing";
import { AuthModalProvider } from "@/components/auth/modal/AuthModalProvider";
import { PwaRuntime } from "@/components/pwa/PwaRuntime";
import "../globals.css";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const tajawal = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700", "800"], variable: "--font-tajawal", display: "swap" });
const alexandria = Alexandria({ subsets: ["arabic"], variable: "--font-alexandria", display: "swap" });

const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://wladi.ma");

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ar = locale === "ar";
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const title = t("title");
  const description = t("description");
  return {
    metadataBase: siteUrl,
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { fr: "/fr", en: "/en", ar: "/ar", "x-default": "/fr" },
    },
    openGraph: { title, description, locale: ar ? "ar_MA" : "en_MA", type: "website", url: `/${locale}` },
  };
}

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages({ locale });
  const isArabic = locale === "ar";

  return (
    <html
      lang={locale}
      dir={isArabic ? "rtl" : "ltr"}
      className={`${nunito.variable} ${fraunces.variable} ${fredoka.variable} ${tajawal.variable} ${alexandria.variable} scroll-smooth scroll-pt-[100px]`}
    >
      <body
        className={`${isArabic ? "locale-ar" : `locale-${locale}`} bg-brand-cream font-sans text-brand-ink`}
      >
        <NextIntlClientProvider
          locale={locale as AppLocale}
          messages={messages}
          formats={intlFormats}
          now={intlReferenceDate}
          timeZone={intlTimeZone}
        >
          <PwaRuntime />
          <AuthModalProvider>{children}</AuthModalProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
