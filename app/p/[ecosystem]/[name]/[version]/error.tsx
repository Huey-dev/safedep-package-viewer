"use client";

export default function PackageReportError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="rounded-lg border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
        <p className="font-medium text-slate-800">Something went wrong.</p>
        <p className="mt-2 text-slate-500">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-4 rounded-md bg-slate-900 px-4 py-2 text-xs font-medium text-white"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
