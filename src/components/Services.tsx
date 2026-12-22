import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Pause, Play, Search, X } from "lucide-react";
import { mediaUrl } from "@/lib/media";
import { matchesSearchTokens, normalizeSearchText, searchTokens } from "@/lib/search";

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
  visual: "training" | "computer-support" | "hotel" | "website" | "automation";
};

type HomepageCategory = {
  title: string;
  status: string;
  summary: string;
  offerId: string;
  visual: FeaturedOffer["visual"];
  pagePath: string;
};

const whatsappBase = "https://wa.me/254798303978?text=";

const offers: Offer[] = [
  {
    id: "digital-skills-training",
    title: "Online computer classes and digital-skills training",
    summary: "Online computer classes and guided digital-skills training for individuals or teams.",
    status: "Enquire for current details",
    details: [
      "Applications are open as expressions of interest only.",
      "Message us on WhatsApp to check the current schedule, fees, and any accreditation details.",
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
    title: "Restaurant & Café Websites",
    summary:
      "A vibrant online smoothie experience for showcasing blends, sharing a menu, and capturing customer orders.",
    status: "Proposed",
    details: [
      "The Blendy preview demonstrates a product-focused website with smoothie discovery, menu browsing, and an order journey.",
      "VEXNOVA can adapt this type of experience for cafés, restaurants, food brands, and other customer-facing businesses.",
    ],
    keywords: [
      "website",
      "websites",
      "Blendy",
      "smoothie",
      "food",
      "menu",
      "online ordering",
      "orders",
      "cafe",
      "restaurant",
    ],
    action: "Ask about a similar website",
  },
  {
    id: "business-automation",
    title: "HAVEN Smart Home Automation",
    summary:
      "An interactive smart-home dashboard concept for connected rooms, climate, lighting, security, and everyday routines.",
    status: "Proposed",
    details: [
      "The HAVEN preview demonstrates live camera feeds, room controls, thermostat settings, lighting brightness, scenes, and music controls.",
      "VEXNOVA can adapt this type of connected dashboard for homes, hospitality, offices, property management, and other automation workflows.",
    ],
    keywords: [
      "automation",
      "smart home",
      "dashboard",
      "IoT",
      "lighting",
      "climate",
      "security",
      "scenes",
      "connected rooms",
    ],
    action: "Ask about a similar dashboard",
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
      "The assistant is in early concept development.",
      "Contact Vexnova through the enquiry link to ask about updates.",
    ],
    keywords: ["AI", "assistant", "artificial intelligence", "waitlist", "updates"],
    action: "Ask about updates",
  },
  {
    id: "online-trading",
    title: "Online trading",
    summary: "An early-stage concept; enquire about its scope and requirements.",
    status: "Idea only",
    details: [
      "Contact us to discuss the concept. Any trading or brokerage offering would require separate confirmation and appropriate authorisation.",
    ],
    keywords: ["online trading", "brokerage", "investment", "markets"],
    action: "Ask about the idea",
  },
  {
    id: "computer-network-repairs",
    title: "Computer setup, network installation, and repairs",
    summary: "Computer and network support for schools, businesses, and others.",
    status: "Available on request",
    details: [
      "The listed scope is computer setup, network installation, and repairs for schools, businesses, and others.",
      "Contact us on WhatsApp to request an assessment and confirm the scope for your site.",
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
    action: "Request an assessment",
  },
  {
    id: "loan-provider-systems",
    title: "Systems for loan providers",
    summary: "A potential systems offering for loan providers, initially focused on Kenya.",
    status: "Enquire about scope and availability",
    details: [
      "Kenya was named as the initial market.",
      "Mogo, Watu Credit, and M-KOPA were mentioned as examples only; no client or partner relationship is implied.",
      "Contact us to discuss the scope and whether we can support your requirements.",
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

const indexedOffers = offers.map((offer) => ({
  offer,
  searchText: normalizeSearchText(
    [offer.title, offer.summary, offer.status, ...offer.details, ...offer.keywords].join(" "),
  ),
}));

const homepageCategories: HomepageCategory[] = [
  {
    title: "AI & Intelligent Systems",
    status: "",
    summary: "AI agents, automation and SaaS.",
    offerId: "digital-skills-training",
    visual: "training",
    pagePath: "/solutions",
  },
  {
    title: "Software Engineering",
    status: "",
    summary: "Applications, websites, and platforms.",
    offerId: "business-websites",
    visual: "hotel",
    pagePath: "/solutions",
  },
  {
    title: "Cybersecurity & Infrastructure",
    status: "",
    summary: "Security and digital infrastructure.",
    offerId: "it-cloud-cybersecurity",
    visual: "computer-support",
    pagePath: "/solutions",
  },
];

const homepageCategoryOffers = homepageCategories.map((category) => {
  const offer = selectFeaturedOffer(category.offerId, category.visual);
  return {
    ...offer,
    title: category.title,
    status: category.status,
    summary: category.summary,
    pagePath: category.pagePath,
  };
});

const productOffers = [
  selectFeaturedOffer("business-websites", "website"),
  selectFeaturedOffer("business-automation", "automation"),
];

// Set these URLs when the corresponding static site builds are added under public/previews/.
const productPreviewSources: Record<string, string | null> = {
  "hotel-management-systems": null,
  "business-websites": "/previews/blendy/index.html",
  "business-automation": "/previews/haven/index.html",
};

const featuredCardTitles: Record<FeaturedOffer["visual"], string> = {
  training: "Digital-skills training",
  "computer-support": "Computer & network support",
  website: "Restaurant & Café Websites",
  automation: "HAVEN Smart Home Automation",
  hotel: "Hotel management systems",
};

function FeaturedVisual({
  offer,
  previewSrc,
}: {
  offer: FeaturedOffer;
  previewSrc?: string | undefined;
}) {
  if (previewSrc) {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F7F6F2]">
        <iframe
          src={previewSrc}
          title={`${offer.title} interactive demonstration`}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          sandbox="allow-scripts allow-forms allow-popups"
          scrolling="no"
          referrerPolicy="no-referrer"
          className="block h-full w-full border-0"
        />
      </div>
    );
  }

  if (offer.visual === "website") {
    return (
      <div
        className="flex aspect-[4/3] w-full flex-col justify-between rounded-2xl bg-[#F7F6F2] p-6 text-black sm:p-8"
        aria-label="Business websites and online services visual"
      >
        <div className="flex items-center justify-between border-b border-black/15 pb-4 text-xs font-semibold uppercase tracking-[0.16em] text-black/55">
          <span>VEXNOVA WEB</span>
          <span>01</span>
        </div>
        <div>
          <p className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Enquiries.
            <br />
            Bookings.
            <br />
            Orders.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-black/65">
            <span className="rounded-full border border-black/15 px-3 py-2">Online service</span>
            <span className="rounded-full border border-black/15 px-3 py-2">Built to scope</span>
          </div>
        </div>
      </div>
    );
  }

  if (offer.visual === "automation") {
    return (
      <div
        className="flex aspect-[4/3] w-full flex-col justify-between rounded-2xl bg-[#171717] p-6 text-white sm:p-8"
        aria-label="Business automation workflow visual"
      >
        <div className="flex items-center justify-between border-b border-white/20 pb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/65">
          <span>VEXNOVA FLOW</span>
          <span>02</span>
        </div>
        <div>
          <p className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Enquire.
            <br />
            Confirm.
            <br />
            Follow up.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-white/75">
            <span className="rounded-full border border-white/20 px-3 py-2">
              Automated workflow
            </span>
            <span className="rounded-full border border-white/20 px-3 py-2">Built to scope</span>
          </div>
        </div>
      </div>
    );
  }

  const images: Record<
    Exclude<FeaturedOffer["visual"], "website" | "automation">,
    { src: string; alt: string }
  > = {
    training: {
      src: "/images/services/digital-skills-training-featured.jpg",
      alt: "Illustrative photo of an instructor guiding adult learners during digital-skills training.",
    },
    "computer-support": {
      src: "/images/services/computer-network-support-featured.jpg",
      alt: "Illustrative photo of a technician setting up a computer network in a small office.",
    },
    hotel: {
      src: "/images/services/hotel-management-featured.jpg",
      alt: "Illustrative photo of hotel staff reviewing operations at a reception desk.",
    },
  };
  const image = images[offer.visual];

  return (
    <img
      src={mediaUrl(image.src)}
      alt={image.alt}
      width={1200}
      height={900}
      loading="lazy"
      decoding="async"
      sizes="(min-width: 1280px) 370px, (min-width: 640px) 50vw, 100vw"
      className="aspect-[4/3] w-full rounded-2xl object-cover"
    />
  );
}

function OfferDetails({
  offer,
  readMoreHref,
}: {
  offer: Offer;
  readMoreHref?: string | undefined;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsId = `offer-details-${offer.id}`;
  const enquiryHref = `${whatsappBase}${encodeURIComponent(`Hello VEXNOVA LABS, I would like to ask about ${offer.title}.`)}`;

  return (
    <div className="mt-4">
      {readMoreHref ? (
        <a
          href={readMoreHref}
          className="inline-flex min-h-10 items-center gap-2 border-b border-[#D4A017] py-2 text-sm font-semibold text-black transition-colors hover:text-[#6B5000] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017]"
        >
          <span>Explore more</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}

function FeaturedCard({
  offer,
  previewSrc,
  displayTitle,
  readMoreHref,
  showStatus = true,
  singleLineSummary = false,
}: {
  offer: FeaturedOffer;
  previewSrc?: string | undefined;
  displayTitle?: string;
  readMoreHref?: string;
  showStatus?: boolean;
  singleLineSummary?: boolean;
}) {
  return (
    <article className="min-w-0">
      <FeaturedVisual offer={offer} previewSrc={previewSrc} />
      {previewSrc ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs leading-relaxed text-black/55">
            Interactive demonstration only — no live orders or connected devices.
          </p>
          <a
            href={previewSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-black underline decoration-black/30 underline-offset-4 transition hover:decoration-[#D4A017] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017]"
          >
            Open full demonstration
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      ) : null}
      <div className="pt-6">
        {showStatus ? (
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[oklch(0.43_0.14_39)] sm:text-xs">
            {offer.status}
          </p>
        ) : null}
        <h3 className="mt-3 text-lg font-semibold leading-[1.14] tracking-[-0.035em] text-[oklch(0.18_0_0)] sm:text-xl">
          <span className="sr-only">{offer.title}</span>
          <span aria-hidden="true">{displayTitle ?? featuredCardTitles[offer.visual]}</span>
        </h3>
        <p
          className={`mt-3 text-base font-light leading-relaxed text-[oklch(0.37_0_0)] ${singleLineSummary ? "sm:whitespace-nowrap sm:text-base" : "sm:text-lg"}`}
        >
          {offer.summary}
        </p>
        <OfferDetails offer={offer} readMoreHref={readMoreHref} />
      </div>
    </article>
  );
}

function SearchResult({ offer }: { offer: Offer }) {
  return (
    <article className="grid gap-3 border-t border-black/15 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8">
      <div>
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[oklch(0.43_0.14_39)] sm:text-xs">
          {offer.status}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-[1.14] tracking-[-0.035em] text-[oklch(0.18_0_0)] sm:text-xl">
          {offer.title}
        </h3>
        <p className="mt-2 max-w-3xl text-base font-light leading-relaxed text-[oklch(0.37_0_0)] sm:text-lg">
          {offer.summary}
        </p>
      </div>
      <div className="sm:min-w-32 sm:text-right">
        <OfferDetails offer={offer} />
      </div>
    </article>
  );
}

function ProductMediaFeature() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPaused = useRef(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          if (!userPaused.current) {
            void video.play().catch(() => setIsPlaying(false));
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPaused.current = false;
      void video.play().catch(() => setIsPlaying(false));
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <section
      aria-labelledby="product-media-heading"
      className="mt-24 border-t border-black/10 pt-20 sm:mt-32 sm:pt-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h3
          id="product-media-heading"
          className="text-3xl font-semibold leading-[1.04] tracking-tight text-black sm:text-4xl lg:text-5xl"
        >
          See practical technology in motion
        </h3>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-black/65 sm:text-base">
          Explore the kind of product experience VEXNOVA LABS can shape around a real business need.
        </p>
      </div>

      <div className="relative mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl bg-black shadow-sm sm:mt-14">
        <video
          ref={videoRef}
          className="aspect-video w-full object-cover"
          muted
          playsInline
          preload="none"
          poster="/practical-technology-in-motion-poster.webp"
          aria-label="VEXNOVA LABS product experience video"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        >
          <source src="/practical-technology-in-motion.mp4" type="video/mp4" />
          Your browser does not support the video element.
        </video>
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          title={isPlaying ? "Pause video" : "Play video"}
          className="absolute bottom-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/75 text-white shadow-lg transition-colors hover:bg-black focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Play className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={() => document.getElementById("solutions-search")?.focus()}
          className="inline-flex min-h-12 items-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D4A017] hover:text-black focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-4"
        >
          Explore more solutions
          <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export function Services() {
  const [query, setQuery] = useState("");
  const trimmedQuery = query.trim();
  const queryTokens = searchTokens(query);
  const matchingOffers = queryTokens.length
    ? indexedOffers
        .filter(({ searchText }) => matchesSearchTokens(searchText, queryTokens))
        .map(({ offer }) => offer)
    : [];

  return (
    <section
      id="solutions"
      className="scroll-mt-20 bg-white py-20 font-[Lexend] text-black sm:py-24 lg:py-28"
      aria-labelledby="solutions-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="mx-auto mb-14 max-w-4xl text-center sm:mb-16">
          <h2
            id="solutions-heading"
            className="text-[clamp(1.25rem,min(4.25vw,4.25vh),2.3rem)] font-semibold leading-[1.05] tracking-[-0.055em] text-[oklch(0.18_0_0)]"
          >
            Build smarter systems with AI, automation, and technology for business growth.
          </h2>

          <div role="search" className="mx-auto mt-8 w-full max-w-2xl sm:mt-10">
            <label htmlFor="solutions-search" className="sr-only">
              Search Vexnova offerings
            </label>
            <div className="flex min-h-14 items-center gap-3 rounded-full border border-black/20 bg-[#F7F6F2] px-5 transition-colors focus-within:border-[#D4A017] focus-within:ring-1 focus-within:ring-[#D4A017]">
              <Search className="h-5 w-5 shrink-0 text-black/55" aria-hidden="true" />
              <input
                id="solutions-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search systems, solutions or training"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent py-4 text-base text-black outline-none placeholder:text-black/45"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear service search"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-black/65 transition-colors hover:bg-black/5 hover:text-black focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="mt-3 text-center text-xs leading-relaxed text-black/55">
              Search all 13 offerings by name, solution, or feature.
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
          <section aria-labelledby="featured-offerings-heading">
            <h3 id="featured-offerings-heading" className="sr-only">
              Featured offerings
            </h3>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-10">
              {homepageCategoryOffers.map((offer) => (
                <FeaturedCard
                  key={offer.id}
                  offer={offer}
                  displayTitle={offer.title}
                  readMoreHref={offer.pagePath}
                  showStatus={false}
                  singleLineSummary
                />
              ))}
            </div>
            <section
              aria-labelledby="products-heading"
              className="mt-24 border-t border-black/10 pt-20 sm:mt-32 sm:pt-24"
            >
              <h3
                id="products-heading"
                className="mx-auto mb-12 max-w-3xl text-center text-3xl font-semibold leading-[1.04] tracking-tight text-black sm:text-4xl"
              >
                Essential products for smoother daily business operations
              </h3>
              <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 xl:gap-x-10">
                {productOffers.map((offer) => (
                  <FeaturedCard
                    key={`product-${offer.id}`}
                    offer={offer}
                    previewSrc={productPreviewSources[offer.id] ?? undefined}
                  />
                ))}
              </div>
              <ProductMediaFeature />
            </section>
          </section>
        )}
      </div>
    </section>
  );
}
