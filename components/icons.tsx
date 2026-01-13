import * as React from "react";

type IconProps = React.SVGProps<SVGSVGElement> & {
  title?: string;
};

function Svg({ title, children, ...props }: IconProps) {
  return (
    <svg
      aria-hidden={title ? undefined : true}
      role={title ? "img" : "presentation"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function GithubIcon(props: IconProps) {
  return (
    <svg
      aria-hidden={props.title ? undefined : true}
      role={props.title ? "img" : "presentation"}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      {props.title ? <title>{props.title}</title> : null}
      <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.61-4.04-1.61-.55-1.4-1.33-1.77-1.33-1.77-1.09-.75.08-.74.08-.74 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.8 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.39 1.24-3.24-.12-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.24a11.4 11.4 0 0 1 6 0c2.3-1.56 3.3-1.24 3.3-1.24.66 1.66.24 2.88.12 3.18.77.85 1.24 1.93 1.24 3.24 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

export function SafeDepLogo(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "SafeDep"}>
      <path d="M6 4h8l4 4v8l-4 4H6l-4-4V8l4-4Z" />
      <path d="M10 8h4v8h-4z" />
    </Svg>
  );
}

export function VersionIcon(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "Version"}>
      <rect x="5" y="5" width="14" height="14" rx="3" />
      <circle cx="12" cy="12" r="2.5" />
    </Svg>
  );
}

export function VulnerabilityIcon(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "Vulnerabilities"}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4" />
      <circle cx="12" cy="16" r="0.8" />
    </Svg>
  );
}

export function ScorecardIcon(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "OpenSSF Scorecard"}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="3" />
      <path d="M8 14v2" />
      <path d="M12 11v5" />
      <path d="M16 9v7" />
    </Svg>
  );
}

export function LicenseIcon(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "License"}>
      <path d="M7 4h7l3 3v13H7z" />
      <path d="M14 4v3h3" />
      <path d="M9 12h6" />
      <path d="M9 16h6" />
    </Svg>
  );
}

export function EcosystemIcon(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "Ecosystem"}>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16" />
      <path d="M12 4a12 12 0 0 1 0 16" />
      <path d="M12 4a12 12 0 0 0 0 16" />
    </Svg>
  );
}

export function RiskLowIcon(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "Low risk"}>
      <circle cx="12" cy="12" r="8" />
      <path d="M8 12h8" />
    </Svg>
  );
}

export function RiskMediumIcon(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "Medium risk"}>
      <circle cx="12" cy="12" r="8" />
      <path d="M8 12h8" />
      <path d="M12 8v8" />
    </Svg>
  );
}

export function RiskHighIcon(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "High risk"}>
      <path d="M12 4l8 8-8 8-8-8 8-8Z" />
      <path d="M12 9v4" />
      <circle cx="12" cy="15" r="0.8" />
    </Svg>
  );
}

export function RiskCriticalIcon(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "Critical risk"}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4" />
      <circle cx="12" cy="16" r="0.9" />
      <path d="M8 8l8 8" />
    </Svg>
  );
}

export function RiskUnknownIcon(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "Unspecified risk"}>
      <circle cx="12" cy="12" r="8" />
      <path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4" />
      <circle cx="12" cy="17" r="0.9" />
    </Svg>
  );
}

export function SortIcon(props: IconProps) {
  return (
    <Svg {...props} title={props.title ?? "Sort"}>
      <path d="M8 6h8" />
      <path d="M6 10h10" />
      <path d="M10 14h6" />
      <path d="M12 18h4" />
    </Svg>
  );
}
