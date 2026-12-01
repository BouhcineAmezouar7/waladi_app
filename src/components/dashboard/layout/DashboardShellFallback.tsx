export function DashboardShellFallback() {
  return (
    <div
      aria-hidden="true"
      className="grid min-h-dvh animate-pulse bg-[#f3eee5] lg:grid-cols-[250px_1fr] motion-reduce:animate-none"
    >
      <aside className="hidden border-e border-[#e4d9c9] bg-[#f8f3ea] p-5 lg:block">
        <div className="mx-auto h-12 w-36 rounded-2xl bg-[#e7dfd3]" />
        <div className="mt-8 grid gap-3">
          {Array.from({ length: 7 }, (_, index) => (
            <div key={index} className="h-11 rounded-xl bg-[#e7dfd3]" />
          ))}
        </div>
      </aside>
      <main className="min-w-0 p-4 sm:p-6 2xl:p-8">
        <div className="h-14 rounded-2xl bg-[#e7dfd3]" />
        <div className="mt-5 h-52 rounded-[26px] bg-[#e7dfd3]" />
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="h-36 rounded-3xl bg-[#e7dfd3]" />
          ))}
        </div>
      </main>
    </div>
  );
}
