import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
          404
        </p>
        <h1 className="text-xl font-semibold text-slate-800">
          Page not found
        </h1>
        <p className="text-sm text-slate-500">
          The URL you entered does not match a known package report.
        </p>
        <Link
          href="/"
          className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
