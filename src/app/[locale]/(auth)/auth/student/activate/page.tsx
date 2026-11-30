import { setRequestLocale } from "next-intl/server";
import { StudentActivationScreen } from "@/components/auth/screens/RegistrationScreens";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <StudentActivationScreen />;
}
