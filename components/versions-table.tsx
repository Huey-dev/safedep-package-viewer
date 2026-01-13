 "use client";

import * as React from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { SortIcon } from "@/components/icons";
import type { SafeDepAvailableVersion } from "@/lib/safedep-types";

function formatDate(value?: string) {
  if (!value) {
    return "--";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
}

export function VersionsTable({
  versions,
}: {
  versions: SafeDepAvailableVersion[];
}) {
  const [sortOrder, setSortOrder] = React.useState<"desc" | "asc">("desc");

  const sortedVersions = React.useMemo(() => {
    const items = [...versions];
    items.sort((a, b) => {
      const aDefault = a.defaultVersion ? 1 : 0;
      const bDefault = b.defaultVersion ? 1 : 0;
      if (aDefault !== bDefault) {
        return sortOrder === "desc" ? bDefault - aDefault : aDefault - bDefault;
      }

      const aDate = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const bDate = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      if (aDate !== bDate) {
        return sortOrder === "desc" ? bDate - aDate : aDate - bDate;
      }

      return sortOrder === "desc"
        ? b.version.localeCompare(a.version)
        : a.version.localeCompare(b.version);
    });
    return items;
  }, [versions, sortOrder]);

  if (!versions.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        No version history available.
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <Table className="min-w-[640px] text-xs text-slate-600">
        <TableHeader>
          <TableRow className="bg-slate-50">
            <TableHead className="w-[220px] px-4 py-3 text-sm font-normal leading-5 text-slate-500">
              Version
            </TableHead>
            <TableHead className="px-4 py-3 text-right text-sm font-normal leading-5 text-slate-500">
              <button
                type="button"
                onClick={() =>
                  setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"))
                }
                className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-700"
                aria-label="Sort published date"
              >
                Published On
                <SortIcon className="size-3" />
              </button>
            </TableHead>
            <TableHead className="w-[140px] px-4 py-3 text-right text-sm font-normal leading-5 text-slate-500">
              &nbsp;
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedVersions.map((version) => (
            <TableRow key={version.version}>
              <TableCell className="px-4 py-3 font-medium text-slate-800">
                <div className="flex items-center gap-2">
                  <span>{version.version}</span>
                  {version.defaultVersion ? (
                    <Badge className="h-5 rounded-full border-0 bg-[#CBFBF1] px-1.5 py-0.5 text-[10px] font-medium leading-none text-[#00786F]">
                      Latest
                    </Badge>
                  ) : null}
                </div>
              </TableCell>
              <TableCell className="px-13 text-right">
                {formatDate(version.publishedAt)}
              </TableCell>
              <TableCell className="px-4 py-3 text-right">
                <span className="text-[11px] font-medium text-emerald-600">
                  View Version
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
