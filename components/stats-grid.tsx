import type { ReactNode } from "react";

interface StatItem {
  label: string;
  value: string;
  icon: ReactNode;
  highlight?: boolean;
}

export function StatsGrid({ items }: { items: StatItem[] }) {
  return (
    <section className="grid gap-1 sm:grid-cols-2 sm:gap-2 lg:grid-cols-5">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex h-[116px] flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="flex items-center gap-2 text-base font-normal leading-6 text-[#62748E]">
            <span className="inline-flex size-6 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </div>
          <div
            className={`text-[28px] font-medium leading-[36px] ${
              item.highlight ? "text-emerald-600" : "text-slate-900"
            }`}
          >
            {item.value}
          </div>
        </div>
      ))}
    </section>
  );
}
