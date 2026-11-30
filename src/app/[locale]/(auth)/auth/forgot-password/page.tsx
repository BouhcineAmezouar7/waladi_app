import { setRequestLocale } from "next-intl/server";
import { RecoveryScreen } from "@/components/auth/screens/RecoveryScreen";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <RecoveryScreen mode="forgot" />;
}
