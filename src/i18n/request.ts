import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { intlFormats, intlTimeZone } from "./config";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  if (!requested || !hasLocale(routing.locales, requested)) notFound();

  // French is the installation default. Until the approved French catalogue is
  // delivered, it deliberately falls back to the complete English catalogue so
  // no page renders partial or raw translation keys.
  const messageLocale = requested === "fr" ? "en" : requested;
  const [{ default: messages }, { default: additions }] = await Promise.all([
    import(`../../messages/${messageLocale}.json`),
    import(`../../messages/${messageLocale}.additions.json`),
  ]);

  return {
    locale: requested,
    messages: { ...messages, ...additions },
    timeZone: intlTimeZone,
    formats: intlFormats,
  };
});
