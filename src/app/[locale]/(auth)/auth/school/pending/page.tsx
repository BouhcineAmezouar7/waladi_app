import { setRequestLocale } from "next-intl/server";
import { AuthStatusScreen } from "@/components/auth/screens/AuthStatusScreen";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <AuthStatusScreen kind="pending" school />;
}
