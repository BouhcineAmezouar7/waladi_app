import { LoaderCircle } from "lucide-react";

export function AuthButton({ children, loading, disabled }: { children: React.ReactNode; loading?: boolean; disabled?: boolean }) {
  return <button type="submit" disabled={disabled || loading} className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#df5d00] px-6 text-base font-black text-white shadow-[0_7px_0_#f1d1a8] transition hover:-translate-y-0.5 hover:bg-[#c95000] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#ff7900]">{loading && <LoaderCircle className="size-5 animate-spin" />}{children}</button>;
}
