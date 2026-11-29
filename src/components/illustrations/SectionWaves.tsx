export function HeroWave() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[45px] sm:h-[70px] lg:h-[100px]">
      <svg className="h-full w-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path
          d="M0 75C157 12 243 121 400 70s252 29 414 6 314-64 626-4v48H0Z"
          fill="#ECF7C8"
        />
        <path
          d="M0 99C147 53 239 132 403 92s263 25 429 2 343-33 608 1v25H0Z"
          fill="#fff"
        />
      </svg>
    </div>
  );
}

export function FooterWave() {
  return (
    <div className="absolute inset-x-0 -top-20 h-20">
      <svg className="h-full w-full" viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path
          d="M0 52c177-71 314 37 500 0s314 24 482-1 276-27 458 7v22H0Z"
          fill="#f5eee4"
        />
      </svg>
    </div>
  );
}
