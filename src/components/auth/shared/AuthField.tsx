import type { InputHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/cn";

interface AuthFieldProps extends InputHTMLAttributes<HTMLInputElement> { label: string; error?: string; registration?: UseFormRegisterReturn; hint?: string }

export function AuthField({ label, error, registration, hint, className, ...props }: AuthFieldProps) {
  const id = props.id ?? registration?.name;
  return (
    <label htmlFor={id} className="block text-sm font-extrabold text-[#3b2a21]">
      {label}
      <input id={id} {...registration} {...props} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className={cn("mt-2 min-h-13 w-full rounded-2xl border border-[#dfd2c2] bg-white px-4 text-base font-semibold outline-none transition placeholder:text-[#aa9a8e] focus:border-[#ff7900] focus:ring-4 focus:ring-[#ff7900]/10", error && "border-[#c43c24]", className)} />
      {hint && !error && <span className="mt-1.5 block text-xs font-semibold text-[#8b796d]">{hint}</span>}
      {error && <span id={`${id}-error`} role="alert" className="mt-1.5 block text-xs font-bold text-[#b83322]">{error}</span>}
    </label>
  );
}
