import Image from "next/image";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { WladiWordmark } from "@/components/ui/WladiWordmark";
import { Link } from "@/i18n/navigation";

export function AuthHeader() {
  return (
    <header className="relative z-20 mx-auto flex h-24 w-full max-w-[1540px] items-center justify-center px-4 sm:h-28 sm:px-8 lg:px-12">
      <Link href="/" aria-label="Wladi" className="flex items-center gap-1.5 text-3xl sm:text-[2.6rem]">
        <Image src="/logo/logo-icon.svg" alt="" width={56} height={50} className="h-11 w-auto sm:h-13" />
        <WladiWordmark />
      </Link>
      <LanguageSwitcher compact className="absolute end-4 top-1/2 -translate-y-1/2 sm:end-8 lg:end-12" />
    </header>
  );
}
