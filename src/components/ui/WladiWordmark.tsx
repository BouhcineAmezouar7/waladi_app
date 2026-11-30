
import { cn } from "@/lib/cn";

interface WladiWordmarkProps {
  className?: string;
  light?: boolean;
}

export function WladiWordmark({
  className,
  light = false,
}: WladiWordmarkProps) {
  return (
    <span
      role="img"
      aria-label="Wladi"
      dir="ltr"
      className={cn(
        "inline-flex shrink-0 select-none items-baseline",
        "font-rounded font-black leading-none tracking-normal gap-[0.045em]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-block -rotate-3",
          light ? "text-white" : "text-[#91bf00]",
        )}
      >
        W
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "inline-block rotate-3",
          light ? "text-white" : "text-[#653313]",
        )}
      >
        l
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "inline-block -rotate-2",
          light ? "text-white" : "text-[#ff7900]",
        )}
      >
        a
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "inline-block",
          light ? "text-white" : "text-[#653313]",
        )}
      >
        d
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "relative inline-block",
          light ? "text-white" : "text-[#ff7900]",
          "after:absolute after:start-1/2 after:top-[.07em]",
          "after:size-[.19em] after:-translate-x-1/2",
          "after:rounded-full",
          light ? "after:bg-white" : "after:bg-[#ffb500]",
        )}
      >
        ı
      </span>
    </span>
  );
}
