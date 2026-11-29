import Image from "next/image";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Link } from "@/i18n/navigation";

export function AuthHeader() {
  return (
    <header className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
      <Link href="/" aria-label="Wladi" className="flex items-center gap-1 font-rounded text-2xl font-bold tracking-[-.04em] text-[#281a13]"><Image src="/logo/logo-icon.svg" alt="" width={43} height={39} />Wladi</Link>
      <LanguageSwitcher compact />
    </header>
  );
}
