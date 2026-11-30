import type { InputHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { Hash, Mail, MapPin, PencilLine, Phone, School, UserRound, UsersRound } from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/cn";

interface AuthFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  registration?: UseFormRegisterReturn;
  hint?: string;
  icon?: LucideIcon;
}

function FieldIcon({ name, type, icon: Icon, className }: { name?: string; type?: string; icon?: LucideIcon; className: string }) {
  const field = name?.toLowerCase() ?? "";
  if (Icon) return <Icon className={className} aria-hidden="true" />;
  if (type === "email" || field.includes("email") || field === "identifier") return <Mail className={className} aria-hidden="true" />;
  if (type === "tel" || field.includes("phone")) return <Phone className={className} aria-hidden="true" />;
  if (field.includes("school")) return <School className={className} aria-hidden="true" />;
  if (field.includes("city")) return <MapPin className={className} aria-hidden="true" />;
  if (field.includes("count")) return <UsersRound className={className} aria-hidden="true" />;
  if (field.includes("code") || type === "number") return <Hash className={className} aria-hidden="true" />;
  if (field.includes("name") || field.includes("username")) return <UserRound className={className} aria-hidden="true" />;
  return <PencilLine className={className} aria-hidden="true" />;
}

export function AuthField({ label, error, registration, hint, icon, className, ...props }: AuthFieldProps) {
  const id = props.id ?? registration?.name;
  return (
    <label htmlFor={id} className="block text-sm font-extrabold text-[#432c20]">
      <span className="flex items-center gap-2"><FieldIcon name={registration?.name} type={props.type} icon={icon} className="size-[17px] text-[#74462a]" />{label}</span>
      <span className="relative mt-2 block">
        <FieldIcon name={registration?.name} type={props.type} icon={icon} className="pointer-events-none absolute start-4 top-1/2 size-[19px] -translate-y-1/2 text-[#a69a91]" />
        <input
          id={id}
          {...registration}
          {...props}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={cn(
            "min-h-13 w-full rounded-[18px] border-2 border-[#e3d7ca] bg-white ps-11 pe-4 text-[15px] font-semibold text-brand-ink outline-none transition placeholder:text-[#aaa19a] hover:border-[#d6c4b1] focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 sm:min-h-14 sm:text-base",
            props.readOnly && "cursor-default bg-[#f7f2eb] text-[#786c64]",
            error && "border-[#c43c24] focus:border-[#c43c24] focus:ring-[#c43c24]/10",
            className,
          )}
        />
      </span>
      {hint && !error && <span id={`${id}-hint`} className="mt-1.5 block text-xs font-semibold text-[#8b796d]">{hint}</span>}
      {error && <span id={`${id}-error`} role="alert" className="mt-1.5 block text-xs font-bold text-[#b83322]">{error}</span>}
    </label>
  );
}
