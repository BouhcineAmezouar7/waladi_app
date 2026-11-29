import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";

export function BrandLogo({ light = false }: { light?: boolean }) {
  const t = useTranslations("Common");
  return (
    <a
      href="#top"
      className={cn(
        "flex items-center gap-1 font-rounded text-[35px] font-semibold tracking-[-1.5px] text-brand-ink",
        light && "text-white",
      )}
      aria-label={t("brandHome")}
    >
      <Image className="h-[46px] w-[51px]" src="/logo/logo-icon.svg" alt="" width={49} height={44} />
      <span>Wladi</span>
    </a>
  );
}
