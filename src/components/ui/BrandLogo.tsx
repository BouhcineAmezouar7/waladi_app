import Image from "next/image";
import { cn } from "@/lib/cn";

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#top"
      className={cn(
        "flex items-center gap-1 font-rounded text-[35px] font-semibold tracking-[-1.5px] text-brand-ink",
        light && "text-white",
      )}
      aria-label="Wladi home"
    >
      <Image className="h-[46px] w-[51px]" src="/logo/logo-icon.svg" alt="" width={49} height={44} />
      <span>Wladi</span>
    </a>
  );
}
