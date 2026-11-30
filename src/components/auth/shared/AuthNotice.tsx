import { CircleAlert, CircleCheck, Info } from "lucide-react";
import { cn } from "@/lib/cn";

export function AuthNotice({ children, tone = "info" }: { children: React.ReactNode; tone?: "info" | "error" | "success" }) {
  const Icon = tone === "error" ? CircleAlert : tone === "success" ? CircleCheck : Info;
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("flex items-start gap-2.5 rounded-[18px] border px-4 py-3 text-sm font-bold leading-relaxed", tone === "error" && "border-[#efc4ba] bg-[#fff4f1] text-[#9d2d1c]", tone === "success" && "border-[#d6e59a] bg-[#f5fadf] text-[#3d6311]", tone === "info" && "border-[#cfe6ef] bg-[#f1f9fc] text-[#29657c]")}>
      <Icon className="mt-0.5 size-[18px] shrink-0" aria-hidden="true" /><span>{children}</span>
    </div>
  );
}
