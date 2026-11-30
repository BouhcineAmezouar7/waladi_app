import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import { WladiWordmark } from "./WladiWordmark";

export function BrandLogo({ light = false }: { light?: boolean }) {
  const t = useTranslations("Common");
  return (
    <a
      href="#top"
      className={cn("flex items-center gap-1.5 text-[35px]")}
      aria-label={t("brandHome")}
    >
      <Image
        className="h-[46px] w-[51px]"
        src="/logo/logo-icon.svg"
        alt=""
        width={49}
        height={44}
      />
      <WladiWordmark light={light} />
    </a>
  );
}
