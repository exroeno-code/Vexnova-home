import { useState } from "react";
import { ArrowUpRight, ChevronDown, Search, X } from "lucide-react";

type Offer = {
  id: string;
  title: string;
  summary: string;
  status: string;
  details: string[];
  keywords: string[];
  action: string;
};

type FeaturedOffer = Offer & {
  visual: "hotel" | "school" | "payments";
};

const whatsappBase = "https://wa.me/254798303978?text=";

const offers: Offer[] = [
  {
    id: "digital-skills-training",
    title: "Online computer classes and digital-skills training",
    summary: "Online computer classes and guided digital-skills training for individuals or teams.",
    status: "Expressions of interest",
    details: [
      "Applications are open as expressions of interest only.",
      "Class details, fees, accreditation, and start dates are not confirmed.",
    ],
    keywords: ["computer", "classes", "digital skills", "training", "learning", "education"],
    action: "Ask about class interest",
  },
  {
    id: "trading-education",
    title: "Trading education",
    summary: "Ask about possible classes or the trading group.",
    status: "Concept stage",
    details: [
      "This offer is at concept stage.",
      "Course details and dates are not confirmed.",
      "Visitors may ask about classes or the trading group; no group invite link was provided.",
    ],
    keywords: ["trading", "education", "classes", "group", "markets"],
    action: "Ask about classes or the group",
  },
  {
    id: "hotel-management-systems",
    title: "Hotel management systems",
    summary: "A proposed setup for the systems behind hotel operations.",
    status: "Proposed",
    details: [
      "Proposed setup and support for bookings, rooms, housekeeping, point-of-sale, inventory, and reporting.",
    ],
    keywords: [
      "hotel",
      "hospitality",
      "bookings",
      "rooms",
      "housekeeping",
      "point of sale",
      "inventory",
      "reporting",
    ],
    action: "Ask about a proposed setup",
  },
  {
    id: "school-management-systems",
    title: "School management systems",
    summary: "A proposed setup for school administration and communication.",
    status: "Proposed",
    details: [
      "Proposed setup and support for admissions, student records, attendance, timetables, exams, fees, and parent communications.",
    ],
    keywords: [
      "school",
      "admissions",
      "students",
      "records",
      "attendance",
      "timetables",
      "exams",
      "fees",
      "parents",
    ],
    action: "Ask about a proposed setup",
  },
  {
    id: "payment-money-management",
    title: "Payment and money-management systems",
    summary: "A proposed software setup for payments, expenses, and financial reporting.",
    status: "Proposed",
    details: [
      "Proposed software setup for invoices, payment links, receipts, reconciliation, expenses, and financial reports.",
      "Financial management is included in this offer, not listed as a separate system.",
    ],
    keywords: [
      "payments",
      "money",
      "financial",
      "finance",
      "invoices",
      "payment links",
      "receipts",
      "reconciliation",
      "expenses",
      "reports",
      "accounting",
    ],
    action: "Ask about a proposed setup",
  },
  {
    id: "business-websites",
    title: "Business websites and online services",
    summary: "Proposed websites for enquiries, bookings, admissions, appointments, or orders.",
    status: "Proposed",
    details: [
      "Proposed websites can include booking, admissions, enquiry, appointment, or order forms, plus hosting and maintenance.",
    ],
    keywords: [
      "website",
      "websites",
      "online",
      "booking",
      "admissions",
      "enquiry",
      "appointment",
      "orders",
      "hosting",
      "maintenance",
    ],
    action: "Ask about a proposed website",
  },
  {
    id: "business-automation",
    title: "Business automation",
    summary: "Proposed task flows for routine follow-ups, confirmations, and reporting.",
    status: "Proposed",
    details: [
      "Proposed automation can cover reminders, enquiry follow-ups, booking confirmations, fee notifications, task flows, and recurring reports.",
    ],
    keywords: [
      "automation",
      "reminders",
      "follow-ups",
      "bookings",
      "confirmations",
      "fees",
      "tasks",
      "reports",
    ],
    action: "Ask about a proposed setup",
  },
  {
    id: "software-setup-integration",
    title: "Business software setup and integration",
    summary: "Proposed help choosing and configuring suitable business software.",
    status: "Proposed",
    details: [
      "Proposed selection and configuration of suitable hotel, school, accounting, inventory, or customer-management software.",
      "Systems can be connected where the software supports it.",
    ],
    keywords: [
      "software",
      "integration",
      "hotel",
      "school",
      "accounting",
      "inventory",
      "customer management",
      "CRM",
      "setup",
    ],
    action: "Ask about a proposed setup",
  },
  {
    id: "it-cloud-cybersecurity",
    title: "IT, cloud, and basic cybersecurity support",
    summary: "Proposed support for work email, cloud files, access, backups, and staff guidance.",
    status: "Proposed",
    details: [
      "Proposed support covers work email, cloud files, access controls, backups, updates, and staff security guidance.",
    ],
    keywords: [
      "IT",
      "cloud",
      "cybersecurity",
      "security",
      "email",
      "files",
      "access controls",
      "backups",
      "updates",
    ],
    action: "Ask about a proposed setup",
  },
  {
    id: "ai-assistant",
    title: "AI assistant",
    summary: "An idea-stage AI assistant with a waitlist for updates.",
    status: "Idea-stage waitlist",
    details: [
      "This is not a usable product yet.",
      "To ask for updates, contact Vexnova through the enquiry link.",
    ],
    keywords: ["AI", "assistant", "artificial intelligence", "waitlist", "updates"],
    action: "Ask about updates",
  },
  {
    id: "online-trading",
    title: "Online trading",
    summary: "An idea only, not an available trading or brokerage service.",
    status: "Idea only",
    details: ["Online trading is not currently an available trading or brokerage service."],
    keywords: ["online trading", "brokerage", "investment", "markets"],
    action: "Ask about the idea",
  },
  {
    id: "computer-network-repairs",
    title: "Computer setup, network installation, and repairs",
    summary: "Computer and network support for schools, businesses, and others.",
    status: "Availability to confirm",
    details: [
      "The listed scope is computer setup, network installation, and repairs for schools, businesses, and others.",
      "Availability for this work was not explicitly confirmed in the service list; please ask before relying on it.",
    ],
    keywords: [
      "computer",
      "setup",
      "network",
      "networking",
      "installation",
      "repairs",
      "hardware",
      "schools",
      "businesses",
    ],
    action: "Check availability",
  },
  {
    id: "loan-provider-systems",
    title: "Systems for loan providers",
    summary: "A potential systems offering for loan providers, initially focused on Kenya.",
    status: "Status to confirm",
    details: [
      "Kenya was named as the initial market.",
      "Mogo, Watu Credit, and M-KOPA were mentioned as examples only; no client or partner relationship is implied.",
      "The status and availability of this offering were not explicitly confirmed.",
    ],
    keywords: ["loan", "lending", "credit", "providers", "Kenya", "Mogo", "Watu Credit", "M-KOPA"],
    action: "Ask about this concept",
  },
];

function selectFeaturedOffer(id: string, visual: FeaturedOffer["visual"]): FeaturedOffer {
  const offer = offers.find((candidate) => candidate.id === id);
  if (!offer) {
    throw new Error(`Featured offer "${id}" is missing from the catalogue`);
  }
  return { ...offer, visual };
}

const featuredOffers = [
  selectFeaturedOffer("hotel-management-systems", "hotel"),
  selectFeaturedOffer("school-management-systems", "school"),
  selectFeaturedOffer("payment-money-management", "payments"),
];

function FeatureArtwork({ offer }: { offer: FeaturedOffer }) {
  const labels = {
    hotel:
      "Illustrative concept for a proposed hotel management system: bookings, rooms, housekeeping, point-of-sale, inventory, and reporting.",
    school:
      "Illustrative concept for a proposed school management system: admissions, student records, attendance, timetables, exams, fees, and parent communications.",
    payments:
      "Illustrative concept for a proposed payment and money-management system: invoices, payment links, receipts, reconciliation, expenses, and financial reports.",
  };

  return (
    <div
      role="img"
      aria-label={labels[offer.visual]}
      className="aspect-[4/3] overflow-hidden bg-[#F0EEE8] p-4 sm:p-5"
    >
      <div
        aria-hidden="true"
        className="flex h-full flex-col border border-black/15 bg-[#FBFAF7] p-4 sm:p-5"
      >
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/60">
            Illustrative concept
          </span>
          <span className="border border-[#D4A017] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-black">
            Proposed
          </span>
        </div>

        {offer.visual === "hotel" && (
          <>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-black/55">
              Hotel operations
            </p>
            <div className="mt-3 grid min-h-0 flex-1 grid-cols-[1fr_0.92fr] gap-2">
              <div className="flex flex-col border border-black/10 bg-[#F2F0E9] p-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
                  Rooms & bookings
                </span>
                <div className="mt-3 grid flex-1 grid-cols-2 gap-1.5">
                  <span className="border border-black/10 bg-white" />
                  <span className="border border-black/10 bg-[#E9D9A9]" />
                  <span className="border border-black/10 bg-white" />
                  <span className="border border-black/10 bg-white" />
                </div>
                <span className="mt-3 text-[10px] leading-snug text-black/60">Housekeeping</span>
              </div>
              <div className="flex flex-col justify-between border border-black/10 p-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
                    Operations
                  </span>
                  <p className="mt-3 border-l-2 border-[#D4A017] pl-2 text-[10px] leading-relaxed">
                    Point of sale
                  </p>
                  <p className="mt-2 border-l-2 border-black/15 pl-2 text-[10px] leading-relaxed">
                    Inventory
                  </p>
                  <p className="mt-2 border-l-2 border-black/15 pl-2 text-[10px] leading-relaxed">
                    Reporting
                  </p>
                </div>
                <span className="mt-3 h-1 w-2/3 bg-[#D4A017]" />
              </div>
            </div>
          </>
        )}

        {offer.visual === "school" && (
          <>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-black/55">
              School administration
            </p>
            <div className="mt-3 grid min-h-0 flex-1 grid-cols-[0.9fr_1.1fr] gap-2">
              <div className="flex flex-col justify-between border border-black/10 bg-[#F2F0E9] p-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
                  Student records
                </span>
                <div className="space-y-2">
                  <span className="block h-1 w-full bg-black/15" />
                  <span className="block h-1 w-4/5 bg-black/10" />
                  <span className="block h-1 w-3/5 bg-[#D4A017]" />
                </div>
                <span className="text-[10px] leading-snug text-black/60">
                  Admissions · attendance
                </span>
              </div>
              <div className="grid grid-rows-2 gap-2">
                <div className="border border-black/10 p-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
                    Timetables · exams
                  </span>
                  <div className="mt-3 grid grid-cols-3 gap-1">
                    <span className="h-4 bg-[#E9D9A9]" />
                    <span className="h-4 bg-black/5" />
                    <span className="h-4 bg-black/10" />
                    <span className="h-4 bg-black/5" />
                    <span className="h-4 bg-[#E9D9A9]" />
                    <span className="h-4 bg-black/5" />
                  </div>
                </div>
                <div className="flex items-center justify-between border border-black/10 bg-[#F2F0E9] p-3">
                  <span className="max-w-[70%] text-[10px] font-semibold uppercase tracking-[0.1em]">
                    Fees & parent communications
                  </span>
                  <span className="h-7 w-7 border border-[#D4A017]" />
                </div>
              </div>
            </div>
          </>
        )}

        {offer.visual === "payments" && (
          <>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-black/55">
              Payment & money management
            </p>
            <div className="mt-3 flex min-h-0 flex-1 flex-col justify-between gap-2">
              <div className="grid grid-cols-3 gap-2">
                {["Invoices", "Payment links", "Receipts"].map((label, index) => (
                  <div key={label} className="min-h-14 border border-black/10 bg-[#F2F0E9] p-2">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.08em]">
                      {label}
                    </span>
                    <span
                      className={`mt-3 block h-1 ${index === 0 ? "w-full bg-[#D4A017]" : "w-2/3 bg-black/15"}`}
                    />
                  </div>
                ))}
              </div>
              <div className="mx-auto h-3 w-px bg-[#D4A017]" />
              <div className="grid grid-cols-2 gap-2">
                <div className="border border-black/10 p-2.5">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.08em]">
                    Reconciliation
                  </span>
                  <span className="mt-3 block h-1 w-3/4 bg-black/15" />
                </div>
                <div className="border border-black/10 p-2.5">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.08em]">
                    Expenses
                  </span>
                  <span className="mt-3 block h-1 w-1/2 bg-[#D4A017]" />
                </div>
              </div>
              <div className="border-l-2 border-[#D4A017] bg-[#F2F0E9] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em]">
                Financial reports
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function OfferDetails({ offer }: { offer: Offer }) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsId = `offer-details-${offer.id}`;
  const enquiryHref = `${whatsappBase}${encodeURIComponent(`Hello VEXNOVA LABS, I would like to ask about ${offer.title}.`)}`;

  return (
    <div className="mt-4">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={detailsId}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex min-h-10 items-center gap-2 border-b border-[#D4A017] py-2 text-sm font-semibold text-black transition-colors hover:text-[#6B5000] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017]"
      >
        <span>{isOpen ? "Read less" : "Read more"}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div id={detailsId} hidden={!isOpen} className="pt-4">
        <ul className="space-y-2 text-sm leading-relaxed text-black/70">
          {offer.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <a
          href={enquiryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-10 items-center gap-2 border-b border-black/30 py-2 text-sm font-semibold text-black transition-colors hover:border-[#D4A017] hover:text-[#6B5000] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017]"
        >
          <span>{offer.action}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function FeaturedCard({ offer }: { offer: FeaturedOffer }) {
  return (
    <article className="min-w-0">
      <FeatureArtwork offer={offer} />
      <div className="pt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5F4A12]">
          {offer.status}
        </p>
        <h3 className="mt-3 text-xl font-semibold leading-tight tracking-tight text-black sm:text-2xl">
          {offer.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-black/65 sm:text-base">{offer.summary}</p>
        <OfferDetails offer={offer} />
      </div>
    </article>
  );
}

function SearchResult({ offer }: { offer: Offer }) {
  return (
    <article className="grid gap-3 border-t border-black/15 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5F4A12]">
          {offer.status}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-black sm:text-xl">
          {offer.title}
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-black/65 sm:text-base">
          {offer.summary}
        </p>
      </div>
      <div className="sm:min-w-32 sm:text-right">
        <OfferDetails offer={offer} />
      </div>
    </article>
  );
}

export function Services() {
  const [query, setQuery] = useState("");
  const trimmedQuery = query.trim().toLowerCase();
  const matchingOffers = trimmedQuery
    ? offers.filter((offer) =>
        [offer.title, offer.summary, offer.status, ...offer.details, ...offer.keywords]
          .join(" ")
          .toLowerCase()
          .includes(trimmedQuery),
      )
    : [];

  return (
    <section
      id="services"
      className="scroll-mt-20 bg-white py-20 text-black sm:py-24 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="mb-12 grid gap-8 lg:mb-16 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.72fr)] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5F4A12]">
              Vexnova Labs · Services and systems
            </p>
            <h2
              id="services-heading"
              className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-tight text-black sm:text-5xl lg:text-[3.25rem]"
            >
              Find practical technology for your business
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-black/65 sm:text-lg">
              Search services, business systems, and training. Featured systems below are proposed,
              not available products.
            </p>
          </div>

          <div role="search" className="w-full">
            <label
              htmlFor="services-search"
              className="mb-2 block text-sm font-semibold text-black"
            >
              Search Vexnova offerings
            </label>
            <div className="flex min-h-14 items-center gap-3 border-b-2 border-black/70 bg-[#F7F6F2] px-4 transition-colors focus-within:border-[#D4A017]">
              <Search className="h-5 w-5 shrink-0 text-black/55" aria-hidden="true" />
              <input
                id="services-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search systems, services or training"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent py-4 text-base text-black outline-none placeholder:text-black/45"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear service search"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-black/65 transition-colors hover:text-black focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-black/55">
              Search the full 13-offer list by name, service, or feature.
            </p>
          </div>
        </header>

        {trimmedQuery ? (
          <section aria-labelledby="service-results-heading">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3
                id="service-results-heading"
                className="text-2xl font-semibold tracking-tight text-black"
              >
                Search results
              </h3>
              <p className="text-sm text-black/60" role="status" aria-live="polite">
                {matchingOffers.length} {matchingOffers.length === 1 ? "match" : "matches"} for “
                {query.trim()}”
              </p>
            </div>
            {matchingOffers.length > 0 ? (
              <div className="border-b border-black/15">
                {matchingOffers.map((offer) => (
                  <SearchResult key={offer.id} offer={offer} />
                ))}
              </div>
            ) : (
              <div className="border-y border-black/15 py-10">
                <p className="text-lg font-semibold text-black">
                  No matching service or system found.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-black/65">
                  Try a term such as “school”, “payments”, “computer”, or “training”.
                </p>
              </div>
            )}
          </section>
        ) : (
          <section aria-labelledby="featured-systems-heading">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5F4A12]">
                  Three featured systems
                </p>
                <h3
                  id="featured-systems-heading"
                  className="mt-2 text-2xl font-semibold tracking-tight text-black sm:text-3xl"
                >
                  Designed around everyday operations
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-black/60">
                Each is marked proposed. “Read more” opens its scope and enquiry option.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-10">
              {featuredOffers.map((offer) => (
                <FeaturedCard key={offer.id} offer={offer} />
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
