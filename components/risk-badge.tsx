import { Badge } from "@/components/ui/badge";
import {
  RiskCriticalIcon,
  RiskHighIcon,
  RiskLowIcon,
  RiskMediumIcon,
  RiskUnknownIcon,
} from "@/components/icons";
import type { SafeDepRisk } from "@/lib/safedep-types";

const riskStyles: Record<
  SafeDepRisk,
  { label: string; className: string; Icon: typeof RiskLowIcon }
> = {
  RISK_LOW: {
    label: "Low",
    className: "border-sky-200 bg-sky-50 text-sky-700",
    Icon: RiskLowIcon,
  },
  RISK_MEDIUM: {
    label: "Medium",
    className: "border-amber-200 bg-amber-50 text-amber-700",
    Icon: RiskMediumIcon,
  },
  RISK_HIGH: {
    label: "High",
    className: "border-orange-200 bg-orange-50 text-orange-700",
    Icon: RiskHighIcon,
  },
  RISK_CRITICAL: {
    label: "Critical",
    className: "border-red-200 bg-red-50 text-red-600",
    Icon: RiskCriticalIcon,
  },
  RISK_UNSPECIFIED: {
    label: "Unspecified",
    className: "border-slate-200 bg-slate-50 text-slate-600",
    Icon: RiskUnknownIcon,
  },
};

export function RiskBadge({ risk }: { risk: SafeDepRisk }) {
  const { label, className, Icon } = riskStyles[risk];

  return (
    <Badge className={`gap-1 px-2 py-0.5 text-[11px] ${className}`}>
      <Icon className="size-3" />
      {label}
    </Badge>
  );
}
