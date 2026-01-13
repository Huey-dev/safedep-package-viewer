"use server";

import type { SafeDepMalysisResponse } from "@/lib/safedep-types";

const SAFEDEP_API_BASE = "https://api.safedep.io";

function mapEcosystem(input: string): string {
  const normalized = input.trim().toUpperCase();
  if (normalized.startsWith("ECOSYSTEM_")) {
    return normalized;
  }

  switch (normalized) {
    case "NPM":
      return "ECOSYSTEM_NPM";
    case "PYPI":
      return "ECOSYSTEM_PYPI";
    case "MAVEN":
      return "ECOSYSTEM_MAVEN";
    case "GO":
    case "GOLANG":
      return "ECOSYSTEM_GO";
    case "RUBYGEMS":
    case "RUBY":
      return "ECOSYSTEM_RUBYGEMS";
    case "NUGET":
      return "ECOSYSTEM_NUGET";
    case "CARGO":
    case "RUST":
      return "ECOSYSTEM_CARGO";
    case "PUB":
      return "ECOSYSTEM_PUB";
    case "SWIFT":
      return "ECOSYSTEM_SWIFT";
    case "COMPOSER":
      return "ECOSYSTEM_COMPOSER";
    case "HELM":
      return "ECOSYSTEM_HELM";
    default:
      return "ECOSYSTEM_UNKNOWN";
  }
}

export async function getMalysisData(params: {
  ecosystem: string;
  name: string;
  version: string;
}): Promise<SafeDepMalysisResponse> {
  const token = process.env.SAFEDEP_API_KEY;
  const tenantId = process.env.SAFEDEP_TENANT_ID;

  if (!token || !tenantId) {
    throw new Error("Missing SAFEDEP_API_KEY or SAFEDEP_TENANT_ID.");
  }

  // Malysis API provides SHA256 + confidence for the package analysis.
  const response = await fetch(
    `${SAFEDEP_API_BASE}/safedep.services.malysis.v1.MalwareAnalysisService/QueryPackageAnalysis`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: token,
        "x-tenant-id": tenantId,
      },
      body: JSON.stringify({
        target: {
          packageVersion: {
            package: {
              ecosystem: mapEcosystem(params.ecosystem),
              name: params.name,
            },
            version: params.version,
          },
        },
      }),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(`SafeDep Malysis API error: ${response.status}`);
  }

  return (await response.json()) as SafeDepMalysisResponse;
}
