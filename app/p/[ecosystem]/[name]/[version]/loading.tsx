export default function LoadingPackageReport() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto flex w-full max-w-[1153px] flex-col gap-4">
        <div className="h-20 rounded-lg bg-white shadow-sm" />
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={`stat-skeleton-${index}`}
              className="h-[116px] rounded-lg bg-white shadow-sm"
            />
          ))}
        </div>
        <div className="h-10 rounded-md bg-white shadow-sm" />
        <div className="h-[360px] rounded-lg bg-white shadow-sm" />
      </div>
    </main>
  );
}
