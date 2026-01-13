import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export interface LicenseRow {
  id: string;
  name: string;
  referenceUrl: string;
}

export function LicensesTable({ licenses }: { licenses: LicenseRow[] }) {
  if (!licenses.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        No license information available.
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <Table className="min-w-[560px] text-xs text-slate-600">
        <TableHeader>
          <TableRow className="bg-slate-50">
            <TableHead className="w-[220px] px-4 py-3 text-sm font-normal leading-5 text-slate-500">
              License ID
            </TableHead>
            <TableHead className="px-48 py-3 text-right text-sm font-normal leading-5 text-slate-500">
              License Name
            </TableHead>
            <TableHead className="px-27 py-3 text-right text-sm font-normal leading-5 text-slate-500">
              Reference URL
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {licenses.map((license) => (
            <TableRow key={license.id}>
              <TableCell className="px-4 py-3 font-medium text-slate-800">
                {license.id}
              </TableCell>
              <TableCell className="px-64 py-3 text-right whitespace-nowrap">
                {license.name}
              </TableCell>
              <TableCell className="px-4 py-3 text-right text-emerald-600 whitespace-nowrap">
                {license.referenceUrl}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}