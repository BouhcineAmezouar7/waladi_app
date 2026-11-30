import { setRequestLocale } from "next-intl/server";
import { SchoolRegisterScreen } from "@/components/auth/screens/RegistrationScreens";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SchoolRegisterScreen />;
}
