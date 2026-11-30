import { setRequestLocale } from "next-intl/server";
import { ParentOnboardingScreen } from "@/components/auth/screens/ParentOnboardingScreen";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ParentOnboardingScreen />;
}
