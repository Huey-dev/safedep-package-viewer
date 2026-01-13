"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

function parseTarget(input: string) {
  const trimmed = input.trim();
  if (!trimmed) {
    return null;
  }

  try {
    const url = new URL(trimmed);
    const parts = url.pathname.split("/").filter(Boolean);
    const pIndex = parts.indexOf("p");
    const slice = pIndex >= 0 ? parts.slice(pIndex + 1) : parts;
    if (slice.length >= 3) {
      return {
        ecosystem: slice[0],
        name: slice[1],
        version: slice[2],
      };
    }
  } catch {
    // Not a full URL, fall through to path parsing.
  }

  const pathParts = trimmed.replace(/^\/+/, "").split("/").filter(Boolean);
  if (pathParts[0] === "p") {
    pathParts.shift();
  }
  if (pathParts.length >= 3) {
    return {
      ecosystem: pathParts[0],
      name: pathParts[1],
      version: pathParts[2],
    };
  }

  return null;
}

export default function Home() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const parsed = useMemo(() => parseTarget(input), [input]);

  const examples = [
    { label: "npm/express/4.10.5", href: "/p/npm/express/4.10.5" },
    {
      label: "go/github.com/gin-gonic/gin/v1.10.0",
      href: "/p/go/github.com/gin-gonic/gin/v1.10.0",
    },
    { label: "pypi/requests/2.32.3", href: "/p/pypi/requests/2.32.3" },
  ];

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F7FB] p-6">
      <div className="flex w-full max-w-4xl flex-col gap-6 rounded-2xl bg-[#F7F2F6] px-6 py-16 text-center shadow-sm">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-slate-800">
            Public Package Scan Report
          </h1>
          <p className="text-sm text-slate-500">
            Paste a package report URL or enter a path to view the scan.
          </p>
        </div>

        <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 text-left">
          <ol className="space-y-1 text-sm text-slate-600">
            <li>1. Copy a SafeDep package report URL or path.</li>
            <li>2. Paste it below (examples included).</li>
            <li>3. Click “View report” to open the results.</li>
          </ol>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="https://localhost:3000/p/npm/express/4.10.5 or npm/express/4.10.5"
              className="flex-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setInput("")}
                className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm hover:bg-slate-50"
              >
                Clear
              </button>
              <button
                type="button"
                disabled={!parsed}
                onClick={() =>
                  parsed &&
                  router.push(`/p/${parsed.ecosystem}/${parsed.name}/${parsed.version}`)
                }
                className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-300"
              >
                View report
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 text-sm text-slate-500">
          <span>Examples</span>
          <div className="flex flex-wrap justify-center gap-3">
            {examples.map((example) => (
              <Link
                key={example.href}
                href={example.href}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-emerald-700 hover:border-emerald-200 hover:bg-emerald-50"
              >
                {example.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
