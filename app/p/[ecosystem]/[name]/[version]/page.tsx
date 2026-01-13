import { getPackageData } from "@/app/actions/getPackageData";
import { getMalysisData } from "@/app/actions/getMalysisData";
import { PackageHeader } from "@/components/package-header";
import { StatsGrid } from "@/components/stats-grid";
import { OverviewPanel } from "@/components/overview-panel";
import { VulnerabilityTable } from "@/components/vulnerability-table";
import { VersionsTable } from "@/components/versions-table";
import { LicensesTable } from "@/components/licenses-table";
import {
  EcosystemIcon,
  LicenseIcon,
  ScorecardIcon,
  VersionIcon,
  VulnerabilityIcon,
} from "@/components/icons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type {
  SafeDepMalysisResponse,
  SafeDepPackageInsightResponse,
} from "@/lib/safedep-types";

function formatDateTime(value?: string) {
  if (!value) {
    return "--";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(value?: string) {
  if (!value) {
    return "--";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function formatScore(score?: number) {
  if (score === undefined || score === null) {
    return "--";
  }
  return `${score.toFixed(1)}/10`;
}

function displayEcosystem(ecosystem?: string) {
  if (!ecosystem) {
    return "--";
  }
  return ecosystem.replace("ECOSYSTEM_", "");
}

function buildSourceUrl(
  data: SafeDepPackageInsightResponse,
  malysis: SafeDepMalysisResponse | null
) {
  const malysisOrigin = malysis?.report?.target?.origin;
  if (malysisOrigin) {
    return malysisOrigin;
  }
  const registry = data.insight.registries?.[0];
  const ecosystem = data.packageVersion.package.ecosystem;
  const name = data.packageVersion.package.name;
  const version = data.packageVersion.version;

  if (!registry) {
    return "--";
  }

  if (registry.includes("npmjs.org") || ecosystem === "ECOSYSTEM_NPM") {
    const trimmed = registry.replace(/\/$/, "");
    return `${trimmed}/${name}/-/${name}-${version}.tgz`;
  }

  return registry;
}

function buildOverviewText(data: SafeDepPackageInsightResponse) {
  const dependencyCount = data.insight.dependencies?.length ?? 0;
  const vulnerabilityCount = data.insight.vulnerabilities?.length ?? 0;
  const published = formatDate(data.insight.packagePublishedAt);

  return {
    summary: `This report covers ${dependencyCount} dependencies and ${vulnerabilityCount} known vulnerabilities. It includes scorecard, license, and ecosystem metadata for quick evaluation.`,
    verification:
      "Manual verification is recommended for high-risk packages before production use.",
    details: `Package published on ${published}. Source and version metadata are derived from the registry and SafeDep Insights API.`,
  };
}

export default async function PackageReportPage({
  params,
}: {
  params: Promise<{ ecosystem: string; name: string; version: string }>;
}) {
  const resolvedParams = await params;
  let data: SafeDepPackageInsightResponse | null = null;
  let malysis: SafeDepMalysisResponse | null = null;
  let errorMessage: string | null = null;

  try {
    // Fetch Insights + Malysis in parallel; Insights is required to render the report.
    const [insightsResult, malysisResult] = await Promise.allSettled([
      getPackageData(resolvedParams),
      getMalysisData(resolvedParams),
    ]);
    if (insightsResult.status === "fulfilled") {
      data = insightsResult.value;
    } else {
      errorMessage = insightsResult.reason?.message ?? String(insightsResult.reason);
    }
    if (malysisResult.status === "fulfilled") {
      malysis = malysisResult.value;
    }
  } catch {
    data = null;
  }

  if (!data) {
    const statusMatch = errorMessage?.match(/\b(\d{3})\b/);
    const status = statusMatch ? Number(statusMatch[1]) : null;
    let message =
      "Package not found or no data available for this version.";

    if (status === 401 || status === 403) {
      message =
        "Unauthorized. Check your SAFEDEP_API_KEY and SAFEDEP_TENANT_ID.";
    } else if (status && status >= 500) {
      message = "SafeDep API is unavailable right now. Please try again later.";
    }

    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
        <div className="rounded-lg border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          {message}
        </div>
      </main>
    );
  }

  const scorecardScore = data.insight.projectInsights?.[0]?.scorecard?.score;
  const licenses = data.insight.licenses?.licenses ?? [];
  const sourceUrl = buildSourceUrl(data, malysis);
  const sha256 = malysis?.report?.target?.sha256 ?? "--";
  const confidence = malysis?.report?.inference?.confidence ?? "--";
  const analyzedAt =
    malysis?.report?.analyzedAt ?? data.insight.packagePublishedAt;
  const overview = buildOverviewText(data);

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto flex w-full max-w-[1153px] flex-col gap-4 px-4 py-6 sm:px-6 sm:py-8">
        <PackageHeader
          packageName={data.packageVersion.package.name}
          version={data.packageVersion.version}
          metadata={[
            {
              label: "Analyzed at",
              value: formatDateTime(analyzedAt),
            },
            {
              label: "Source",
              value: sourceUrl,
              href: sourceUrl === "--" ? undefined : sourceUrl,
            },
            {
              label: "SHA256",
              value: sha256,
            },
            {
              label: "Confidence",
              value: confidence,
            },
          ]}
        />

        <StatsGrid
          items={[
            {
              label: "Version",
              value: data.packageVersion.version,
              icon: <VersionIcon className="size-4 text-emerald-600" />,
            },
            {
              label: "Vulnerabilities",
              value: `${data.insight.vulnerabilities?.length ?? 0}`,
              icon: <VulnerabilityIcon className="size-4 text-rose-500" />,
            },
            {
              label: "OpenSSF Scorecard",
              value: formatScore(scorecardScore),
              icon: <ScorecardIcon className="size-4 text-emerald-600" />,
              highlight: true,
            },
            {
              label: "License",
              value: licenses[0]?.licenseId ?? "--",
              icon: <LicenseIcon className="size-4 text-emerald-600" />,
            },
            {
              label: "Ecosystem",
              value: displayEcosystem(data.packageVersion.package.ecosystem),
              icon: <EcosystemIcon className="size-4 text-emerald-600" />,
            },
          ]}
        />

        <Tabs defaultValue="overview" className="gap-4">
          <TabsList className="w-full flex-wrap justify-start gap-2 rounded-md bg-[#F1F5F9] p-1">
            {["overview", "vulnerabilities", "versions", "license"].map(
              (tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="h-7 flex-none rounded-md px-3 text-[11px] font-medium capitalize text-slate-500 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm"
                >
                  {tab}
                </TabsTrigger>
              )
            )}
          </TabsList>
          <TabsContent value="overview">
            <OverviewPanel
              summary={overview.summary}
              verification={overview.verification}
              details={overview.details}
            />
          </TabsContent>
          <TabsContent value="vulnerabilities">
            <VulnerabilityTable
              vulnerabilities={data.insight.vulnerabilities ?? []}
            />
          </TabsContent>
          <TabsContent value="versions">
            <VersionsTable versions={data.insight.availableVersions ?? []} />
          </TabsContent>
          <TabsContent value="license">
            <LicensesTable
              licenses={licenses.map((license) => ({
                id: license.licenseId ?? "--",
                name: license.licenseId ?? "--",
                referenceUrl: license.licenseId
                  ? `https://spdx.org/licenses/${license.licenseId}.html`
                  : "--",
              }))}
            />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
