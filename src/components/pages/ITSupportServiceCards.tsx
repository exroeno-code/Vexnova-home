import { useState } from "react";
import { ChevronDown, Database, Network, ShieldCheck, type LucideIcon } from "lucide-react";
import "./ITSupportServiceCards.css";

type SecurityArea = {
  number: string;
  eyebrow: string;
  title: string;
  summary: string;
  scopeLabel: string;
  scope: string;
  details: string[];
  visualLabel: string;
  visualItems: string[];
  Icon: LucideIcon;
  tone: string;
};

const securityAreas: SecurityArea[] = [
  {
    number: "01",
    eyebrow: "Application security",
    title: "Web application & infrastructure assessments",
    summary: "Review applications and infrastructure for weaknesses that could expose systems or data.",
    scopeLabel: "Focus area",
    scope: "Web apps & infrastructure",
    details: [
      "Assess web applications and supporting infrastructure for common security weaknesses.",
      "Document findings and practical remediation priorities.",
    ],
    visualLabel: "ASSESSMENT",
    visualItems: ["Application review", "Configuration checks", "Remediation priorities"],
    Icon: ShieldCheck,
    tone: "it-support-card--one",
  },
  {
    number: "02",
    eyebrow: "Network & endpoint protection",
    title: "Hardening, firewalls & endpoint security",
    summary: "Strengthen the systems and network boundaries that organizations rely on.",
    scopeLabel: "Focus area",
    scope: "Networks & endpoints",
    details: [
      "Network hardening and firewall configuration reviews.",
      "Endpoint protection planning and security hygiene checks.",
    ],
    visualLabel: "PROTECTION",
    visualItems: ["Network hardening", "Firewall controls", "Endpoint protection"],
    Icon: Network,
    tone: "it-support-card--two",
  },
  {
    number: "03",
    eyebrow: "Resilience & access",
    title: "Backup, recovery & identity controls",
    summary: "Prepare for disruption and review how people and systems access important resources.",
    scopeLabel: "Focus area",
    scope: "Recovery & access",
    details: [
      "Backup planning, disaster recovery, and uptime monitoring.",
      "Identity and access-control reviews, plus security hygiene audits.",
    ],
    visualLabel: "RESILIENCE",
    visualItems: ["Backup & recovery", "Uptime monitoring", "Identity & access"],
    Icon: Database,
    tone: "it-support-card--three",
  },
];

function SecurityAreaCard({ area }: { area: SecurityArea }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = `security-area-details-${area.number}`;
  const Icon = area.Icon;

  return (
    <article
      aria-labelledby={`security-area-title-${area.number}`}
      className={`${area.tone} group min-w-0 overflow-hidden rounded-[0.625rem] border border-[oklch(1_0_0/0.22)] p-4 shadow-[0_8px_22px_oklch(0.212_0.058_38/0.14)] transition duration-300 ease-out hover:-translate-y-[3px] hover:shadow-[0_14px_30px_oklch(0.212_0.058_38/0.22)] sm:p-5 lg:rounded-[1rem] lg:p-6`}
    >
      <div className="flex min-h-12 items-start justify-between gap-4">
        <p className="pt-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] opacity-85">
          {area.eyebrow}
        </p>
        <span aria-hidden="true" className="font-mono text-sm tracking-[0.12em] opacity-85">
          {area.number}
        </span>
      </div>

      <h2
        id={`security-area-title-${area.number}`}
        className="mt-3 min-h-[3.5rem] text-lg font-semibold leading-[1.14] tracking-[-0.035em] sm:text-xl"
      >
        {area.title}
      </h2>
      <p className="mt-2 min-h-[3rem] text-sm leading-relaxed opacity-90">{area.summary}</p>

      <div className="mt-5 flex aspect-[3/2] w-full flex-col justify-between rounded-[0.375rem] border border-current/15 bg-black/10 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] opacity-75">
            {area.visualLabel}
          </span>
          <Icon className="h-7 w-7 opacity-90" aria-hidden="true" />
        </div>
        <ul className="grid grid-cols-1 gap-2 text-xs font-medium sm:grid-cols-2">
          {area.visualItems.map((item) => (
            <li key={item} className="rounded-full border border-current/20 px-3 py-2">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex min-h-[3rem] items-center justify-between gap-3 border-y border-[oklch(1_0_0/0.34)] py-2.5">
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.14em] opacity-85">
          {area.scopeLabel}
        </span>
        <span className="text-right text-sm font-semibold leading-snug">{area.scope}</span>
      </div>

      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={detailsId}
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className="mt-2 inline-flex min-h-11 items-center gap-2 border-b border-current py-2 text-sm font-semibold transition-opacity hover:opacity-80 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2"
      >
        {isExpanded ? "Less about " : "More about "}
        {area.eyebrow}
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-transform ${isExpanded ? "rotate-180" : ""}`}
        />
      </button>
      <div id={detailsId} hidden={!isExpanded} className="pt-4">
        <ul className="space-y-2 text-sm leading-relaxed opacity-90">
          {area.details.map((detail) => (
            <li key={detail} className="flex gap-2">
              <span aria-hidden="true" className="mt-[0.68rem] h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ITSupportServiceCards() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
      {securityAreas.map((area) => (
        <SecurityAreaCard key={area.number} area={area} />
      ))}
    </div>
  );
}
