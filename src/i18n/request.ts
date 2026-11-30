import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { intlFormats, intlTimeZone } from "./config";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  if (!requested || !hasLocale(routing.locales, requested)) notFound();

  const [{ default: messages }, { default: additions }] = await Promise.all([
    import(`../../messages/${requested}.json`),
    import(`../../messages/${requested}.additions.json`),
  ]);

  return {
    locale: requested,
    messages: { ...messages, ...additions },
    timeZone: intlTimeZone,
    formats: intlFormats,
  };
});
