export function AuthDivider({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 text-xs font-extrabold text-[#8d7b70] sm:text-sm">
      <span className="h-px flex-1 bg-[#ded3c8]" />
      <span>{children}</span>
      <span className="h-px flex-1 bg-[#ded3c8]" />
    </div>
  );
}
