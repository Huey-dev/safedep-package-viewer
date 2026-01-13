export type SafeDepEcosystem =
  | "ECOSYSTEM_NPM"
  | "ECOSYSTEM_PYPI"
  | "ECOSYSTEM_MAVEN"
  | "ECOSYSTEM_GO"
  | "ECOSYSTEM_RUBYGEMS"
  | "ECOSYSTEM_NUGET"
  | "ECOSYSTEM_CARGO"
  | "ECOSYSTEM_PUB"
  | "ECOSYSTEM_SWIFT"
  | "ECOSYSTEM_COMPOSER"
  | "ECOSYSTEM_HELM"
  | "ECOSYSTEM_UNKNOWN";

export type SafeDepRisk =
  | "RISK_LOW"
  | "RISK_MEDIUM"
  | "RISK_HIGH"
  | "RISK_CRITICAL"
  | "RISK_UNSPECIFIED";

export interface SafeDepPackageRef {
  ecosystem: SafeDepEcosystem | string;
  name: string;
}

export interface SafeDepPackageVersion {
  package: SafeDepPackageRef;
  version: string;
}

export interface SafeDepDependency {
  package: SafeDepPackageRef;
  version: string;
}

export interface SafeDepVulnerabilitySeverity {
  type: string;
  score?: string;
  risk?: SafeDepRisk | string;
}

export interface SafeDepVulnerability {
  id: {
    type: string;
    value: string;
  };
  summary?: string;
  aliases?: Array<{
    type: string;
    value: string;
  }>;
  related?: Array<{
    value: string;
  }>;
  severities?: SafeDepVulnerabilitySeverity[];
  publishedAt?: string;
  modifiedAt?: string;
}

export interface SafeDepScorecard {
  date?: string;
  score?: number;
  repo?: {
    name?: string;
    commit?: string;
  };
  checks?: Array<{
    name?: string;
    score?: number;
    reason?: string;
    documentation?: {
      url?: string;
      description?: string;
    };
  }>;
}

export interface SafeDepProjectInsight {
  project?: {
    type?: string;
    name?: string;
    url?: string;
  };
  stars?: string;
  forks?: string;
  issues?: {
    open?: string;
  };
  scorecard?: SafeDepScorecard;
}

export interface SafeDepLicenses {
  licenses?: Array<{
    licenseId?: string;
  }>;
}

export interface SafeDepAvailableVersion {
  version: string;
  publishedAt?: string;
  defaultVersion?: boolean;
}

export interface SafeDepDependencyGraphNode {
  packageVersion: SafeDepPackageVersion;
  relation?: string;
}

export interface SafeDepDependencyGraph {
  dependencies?: SafeDepDependencyGraphNode[];
  dependencyRelations?: Array<{
    from?: number;
    to?: number;
    requirement?: string;
  }>;
}

export interface SafeDepInsightPayload {
  dependencies?: SafeDepDependency[];
  vulnerabilities?: SafeDepVulnerability[];
  projectInsights?: SafeDepProjectInsight[];
  licenses?: SafeDepLicenses;
  packagePublishedAt?: string;
  registries?: string[];
  availableVersions?: SafeDepAvailableVersion[];
  dependencyGraph?: SafeDepDependencyGraph;
}

export interface SafeDepPackageInsightResponse {
  packageVersion: SafeDepPackageVersion;
  insight: SafeDepInsightPayload;
}

export interface SafeDepMalysisTarget {
  origin?: string;
  sha256?: string;
}

export interface SafeDepMalysisInference {
  confidence?: string;
  summary?: string;
  details?: string;
}

export interface SafeDepMalysisReport {
  packageVersion?: SafeDepPackageVersion;
  target?: SafeDepMalysisTarget;
  analyzedAt?: string;
  inference?: SafeDepMalysisInference;
}

export interface SafeDepMalysisResponse {
  analysisId?: string;
  status?: string;
  report?: SafeDepMalysisReport;
}
