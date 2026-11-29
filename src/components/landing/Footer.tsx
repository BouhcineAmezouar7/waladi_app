import { footerGroups } from "@/data/landing";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#f5eee4] px-5 pb-6 pt-14 sm:px-8 sm:pt-16 lg:px-12 xl:px-20">
      <div className="grid gap-10 border-b border-[#ddcfc1] pb-12 lg:grid-cols-[1.4fr_2fr] lg:gap-20">
        <div>
          <BrandLogo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-muted">Helping families and schools share a safer, calmer, more connected school day.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["English", "Français", "العربية"].map((language, index) => <button key={language} type="button" className={`rounded-full border px-3 py-1.5 text-xs font-bold transition hover:-translate-y-0.5 ${index === 0 ? "border-brand-ink bg-brand-ink text-white" : "border-[#d3c3b5] bg-white/40"}`}>{language}</button>)}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {footerGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <b className="font-rounded text-base">{group.title}</b>
              {group.links.map((link, index) => <a key={`${link.label}-${index}`} href={`#${link.id}`} className="text-sm text-brand-muted transition-colors hover:text-brand-orange">{link.label}</a>)}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between gap-3 pt-5 text-xs text-brand-muted sm:flex-row sm:items-center">
        <span>© 2026 Wladi. Made with care in Morocco.</span><span className="font-rounded tracking-[.3em] text-brand-orange" aria-hidden="true">✦ learn · grow · shine ✦</span>
      </div>
      <span className="absolute -right-12 -top-14 size-40 rounded-full bg-[#e6f4b8]" aria-hidden="true" />
    </footer>
  );
}
