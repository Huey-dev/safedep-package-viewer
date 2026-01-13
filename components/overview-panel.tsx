interface OverviewPanelProps {
  summary: string;
  verification: string;
  details: string;
}

export function OverviewPanel({
  summary,
  verification,
  details,
}: OverviewPanelProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 text-xs text-slate-500">
      <div className="space-y-6 pl-28">
        <section className="border-l-4 border-[#009689] pl-4">
          <h3 className="text-base font-semibold leading-6 text-slate-700">
            Summary
          </h3>
          <p className="mt-2 text-sm font-normal leading-5 text-slate-500">
            {summary}
          </p>
        </section>
        <section className="border-l-4 border-slate-200 pl-4">
          <h3 className="text-base font-semibold leading-6 text-slate-700">
            Verification Record
          </h3>
          <p className="mt-2 text-sm font-normal leading-5 text-slate-500">
            {verification}
          </p>
        </section>
        <section className="border-l-4 border-slate-200 pl-4">
          <h3 className="text-base font-semibold leading-6 text-slate-700">
            Details
          </h3>
          <p className="mt-2 text-sm font-normal leading-5 text-slate-500">
            {details}
          </p>
        </section>
      </div>
    </div>
  );
}
