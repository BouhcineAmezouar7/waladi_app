import { CircleAlert, CircleCheck, Info } from "lucide-react";
import { cn } from "@/lib/cn";

export function AuthNotice({ children, tone = "info" }: { children: React.ReactNode; tone?: "info" | "error" | "success" }) {
  const Icon = tone === "error" ? CircleAlert : tone === "success" ? CircleCheck : Info;
  return <div role={tone === "error" ? "alert" : "status"} className={cn("flex items-start gap-2 rounded-2xl px-4 py-3 text-sm font-bold", tone === "error" ? "bg-[#fde5df] text-[#9d2d1c]" : tone === "success" ? "bg-[#eaf6c5] text-[#3d6311]" : "bg-[#e8f5fb] text-[#29657c]")}><Icon className="mt-0.5 size-4 shrink-0" />{children}</div>;
}
