import { ArrowRight, LoaderCircle } from "lucide-react";

interface AuthButtonProps { children: React.ReactNode; loading?: boolean; disabled?: boolean }

export function AuthButton({ children, loading, disabled }: AuthButtonProps) {
  return (
    <button type="submit" disabled={disabled || loading} className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-[18px] bg-brand-orange px-6 text-base font-black text-white shadow-[0_5px_0_#d95f00] transition hover:-translate-y-0.5 hover:bg-[#ed6f00] hover:shadow-[0_7px_0_#d95f00] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand-orange sm:text-lg">
      {loading ? <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> : null}
      {children}
      {!loading && <ArrowRight className="size-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />}
    </button>
  );
}
