import type { AvatarColor } from "@/types/landing";
import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";

const avatarColors: Record<AvatarColor, string> = {
  orange: "bg-brand-orange text-white",
  lime: "bg-brand-lime text-brand-ink",
  yellow: "bg-[#ffd863] text-brand-ink",
};

export function Avatar({
  name,
  color = "orange",
}: {
  name: string;
  color?: AvatarColor;
}) {
  const t = useTranslations("Common");
  return (
    <div
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full border-[3px] border-white font-rounded text-sm font-black shadow-[0_5px_12px_rgba(40,26,19,.12)]",
        avatarColors[color],
      )}
      aria-label={t("profileIllustration", { name })}
    >
      <span>{name.charAt(0)}</span>
    </div>
  );
}
