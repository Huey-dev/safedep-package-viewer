import Image from "next/image";
import Link from "next/link";

import { GithubIcon } from "@/components/icons";

export interface PackageMetaItem {
  label: string;
  value: string;
  href?: string;
}

interface PackageHeaderProps {
  packageName: string;
  version: string;
  metadata: PackageMetaItem[];
}

export function PackageHeader({
  packageName,
  version,
  metadata,
}: PackageHeaderProps) {
  return (
    <header className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col items-start gap-1.5 text-sm font-normal leading-5 text-[#90A1B9]">
          <span className="uppercase">Powered by</span>
          <Link href="/" aria-label="Go to home">
            <Image
              src="/safedep-logo-wordmark.png"
              alt="SafeDep"
              width={160}
              height={58}
              className="h-[58px] w-[160px] object-contain"
              priority
            />
          </Link>
        </div>
        <Link
          href="https://github.com/apps/safedep"
          className="inline-flex items-center gap-2 rounded-md bg-[#009689] px-4 py-2 text-sm font-medium leading-5 text-white shadow-sm transition hover:bg-[#007f73]"
        >
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/20">
            <GithubIcon className="size-4 text-white" />
          </span>
          Install GitHub App
        </Link>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <span className="inline-flex size-6 items-center justify-center rounded-md border border-slate-200 bg-white p-1">
            <GithubIcon className="size-4 text-slate-700" />
          </span>
          <span>
            {packageName}@{version}
          </span>
        </div>
        <div className="mt-2 space-y-1 text-[11px] text-slate-500">
          {metadata.map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <span className="text-slate-400">{item.label}</span>
              {item.href ? (
                <Link
                  href={item.href}
                  className="break-all text-emerald-700 hover:underline sm:truncate"
                >
                  {item.value}
                </Link>
              ) : (
                <span className="break-all text-slate-600 sm:truncate">
                  {item.value}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
