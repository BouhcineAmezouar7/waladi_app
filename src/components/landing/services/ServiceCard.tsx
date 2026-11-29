import {
  ArrowUpRight,
  BookOpen,
  BusFront,
  ChartNoAxesColumnIncreasing,
  MessageCircleMore,
  UsersRound,
} from "lucide-react";
import type { services } from "@/data/landing";
import type { ServiceArtType } from "@/types/landing";
import { cn } from "@/lib/cn";
import { ServiceArtwork } from "./ServiceArtwork";
import { ServiceReveal } from "./ServiceReveal";

type Service = (typeof services)[number];
const styles = {
  bus: {
    shell: "bg-[#eaf4bd] xl:col-span-7",
    accent: "text-[#557600]",
    icon: BusFront,
    label: "THE MORNING ROUTE",
  },
  family: {
    shell: "bg-[#fff0c4] xl:col-span-5",
    accent: "text-[#a94b00]",
    icon: UsersRound,
    label: "ONE FAMILY SPACE",
  },
  chart: {
    shell: "bg-[#d9effa] xl:col-span-4",
    accent: "text-[#086b8c]",
    icon: ChartNoAxesColumnIncreasing,
    label: "LITTLE ACHIEVEMENTS",
  },
  chat: {
    shell: "bg-[#fce4d7] xl:col-span-4",
    accent: "text-[#b64a13]",
    icon: MessageCircleMore,
    label: "STAY IN THE LOOP",
  },
  book: {
    shell: "bg-[#eee7fa] xl:col-span-4",
    accent: "text-[#695099]",
    icon: BookOpen,
    label: "KEEP ON LEARNING",
  },
} satisfies Record<
  ServiceArtType,
  { shell: string; accent: string; icon: typeof BusFront; label: string }
>;

export function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const theme = styles[service.art];
  const Icon = theme.icon;
  const large = service.art === "bus" || service.art === "family";
  return (
    <ServiceReveal
      index={index}
      className={cn(
        "group relative isolate flex min-w-0 flex-col overflow-hidden rounded-[32px] p-6 sm:rounded-[40px] sm:p-8",
        theme.shell,
        large
          ? "min-h-[460px] xl:min-h-[490px]"
          : "min-h-[380px] xl:min-h-[400px]",
      )}
    >
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className={cn(
            "inline-flex items-center gap-2 text-[10px] font-black tracking-[.12em] sm:text-[11px]",
            theme.accent,
          )}
        >
          <span className="grid size-9 place-items-center rounded-full bg-white/75">
            <Icon size={18} strokeWidth={2.3} aria-hidden="true" />
          </span>
          {theme.label}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "font-display text-[36px] font-extrabold leading-none opacity-25",
            theme.accent,
          )}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <ServiceArtwork art={service.art} />
      <div className="relative z-10 mt-auto flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-rounded text-[clamp(25px,2.3vw,35px)] font-bold leading-[1.08] tracking-[-.025em] text-brand-ink">
            {service.title}
          </h3>
          <p className="mt-2 max-w-[390px] text-sm leading-relaxed text-[#51453b] sm:text-base">
            {service.text}
          </p>
        </div>
        {/* Preserve the destination used by the original ServicesSection. */}
        <a
          href="#parents"
          aria-label={`Explore ${service.title}`}
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-full bg-white transition-colors hover:bg-brand-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink motion-safe:transition-transform motion-safe:group-hover:-rotate-6 sm:size-14",
            theme.accent,
          )}
        >
          <ArrowUpRight size={23} strokeWidth={2.2} aria-hidden="true" />
        </a>
      </div>
    </ServiceReveal>
  );
}
