import { useState } from "react";
import { ChevronDown } from "lucide-react";
import "./ITSupportServiceCards.css";

type SupportService = {
  number: string;
  eyebrow: string;
  title: string;
  summary: string;
  scopeLabel: string;
  scope: string;
  details: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  tone: string;
};

const services: SupportService[] = [
  {
    number: "01",
    eyebrow: "Setup & configuration",
    title: "Computer setup & configuration",
    summary: "Get computers set up and configured for the work ahead.",
    scopeLabel: "Service focus",
    scope: "Computer setup",
    details: ["The listed service is computer setup & configuration."],
    image: "/images/it-support/computer-setup.svg",
    imageAlt: "Illustration of a desktop computer prepared for setup and configuration.",
    imageCaption: "Computer setup",
    tone: "it-support-card--one",
  },
  {
    number: "02",
    eyebrow: "Hardware & software",
    title: "Troubleshooting & repairs",
    summary: "Support for hardware and software troubleshooting and repairs.",
    scopeLabel: "Service focus",
    scope: "Hardware + software",
    details: ["Hardware/software troubleshooting & repairs."],
    image: "/images/it-support/device-repair.svg",
    imageAlt: "Illustration of a computer being inspected and repaired.",
    imageCaption: "Troubleshooting & repairs",
    tone: "it-support-card--two",
  },
  {
    number: "03",
    eyebrow: "Networks & ongoing care",
    title: "Networks & ongoing support",
    summary: "Network installation, ongoing maintenance, and on-site support.",
    scopeLabel: "Service area",
    scope: "Kakamega & nearby",
    details: [
      "Network installation for schools, offices, and small businesses.",
      "Ongoing maintenance & on-site support in Kakamega and surrounding areas.",
    ],
    image: "/images/it-support/network-installation.svg",
    imageAlt: "Illustration of a network switch connected to Ethernet cables.",
    imageCaption: "Network installation",
    tone: "it-support-card--three",
  },
];

function ServiceCard({ service }: { service: SupportService }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = `it-support-details-${service.number}`;

  return (
    <article
      aria-labelledby={`it-support-title-${service.number}`}
      className={`${service.tone} group min-w-0 overflow-hidden rounded-[0.625rem] border border-[oklch(1_0_0/0.22)] p-4 shadow-[0_8px_22px_oklch(0.212_0.058_38/0.14)] transition duration-300 ease-out hover:-translate-y-[3px] hover:shadow-[0_14px_30px_oklch(0.212_0.058_38/0.22)] sm:p-5 lg:rounded-[1rem] lg:p-6`}
    >
      <div className="flex min-h-12 items-start justify-between gap-4">
        <p className="pt-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] opacity-85">
          {service.eyebrow}
        </p>
        <span
          aria-hidden="true"
          className="font-mono text-sm tracking-[0.12em] opacity-85"
        >
          {service.number}
        </span>
      </div>

      <h2
        id={`it-support-title-${service.number}`}
        className="mt-3 min-h-[3.5rem] text-lg font-semibold leading-[1.14] tracking-[-0.035em] sm:text-xl"
      >
        {service.title}
      </h2>
      <p className="mt-2 min-h-[3rem] text-sm leading-relaxed opacity-90">
        {service.summary}
      </p>

      <div className="relative mx-auto mt-5 aspect-[3/2] w-full max-w-[28rem]">
        <div
          aria-hidden="true"
          className="absolute inset-3 rotate-[-3deg] rounded-[0.375rem] border border-[oklch(1_0_0/0.8)] bg-[oklch(1_0_0/0.6)] shadow-sm"
        />
        <div
          aria-hidden="true"
          className="absolute inset-1.5 rotate-[2deg] rounded-[0.375rem] border border-[oklch(1_0_0/0.22)] bg-[oklch(1_0_0/0.8)]"
        />
        <figure className="absolute inset-0 overflow-hidden rounded-[0.375rem] bg-[oklch(0.212_0.058_38/0.2)] shadow-[0_4px_12px_oklch(0.212_0.058_38/0.24)]">
          <img
            src={service.image}
            alt={service.imageAlt}
            width={1200}
            height={870}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <figcaption className="absolute bottom-3 left-3 rounded-full bg-[oklch(0.994_0_0/0.94)] px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.11em] text-[oklch(0.289_0_0)] shadow-sm backdrop-blur-sm">
            {service.imageCaption}
          </figcaption>
        </figure>
      </div>

      <div className="mt-5 flex min-h-[3rem] items-center justify-between gap-3 border-y border-[oklch(1_0_0/0.34)] py-2.5">
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.14em] opacity-85">
          {service.scopeLabel}
        </span>
        <span className="text-right text-sm font-semibold leading-snug">
          {service.scope}
        </span>
      </div>

      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={detailsId}
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className="mt-2 inline-flex min-h-11 items-center gap-2 border-b border-current py-2 text-sm font-semibold transition-opacity hover:opacity-80 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2"
      >
        {isExpanded ? "Less about " : "More about "}
        {service.title}
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-transform ${isExpanded ? "rotate-180" : ""}`}
        />
      </button>
      <div id={detailsId} hidden={!isExpanded} className="pt-4">
        <ul className="space-y-2 text-sm leading-relaxed opacity-90">
          {service.details.map((detail) => (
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
      {services.map((service) => (
        <ServiceCard key={service.number} service={service} />
      ))}
    </div>
  );
}
