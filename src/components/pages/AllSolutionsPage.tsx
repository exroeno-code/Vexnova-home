import { ArrowLeft, ArrowUpRight, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { matchesSearchTokens, normalizeSearchText, searchTokens } from "@/lib/search";
import { Footer } from "../Footer";

type SolutionDivision = {
  title: string;
  description: string;
  sectionLabel: "Solutions we offer" | "Research areas";
  solutions: string[];
  products: string[];
};

const divisions: SolutionDivision[] = [
  {
    title: "Software Engineering & Development",
    description: "Practical software systems for SMEs and organizations building for scale.",
    sectionLabel: "Solutions we offer",
    solutions: [
      "Custom website design and development",
      "E-commerce platforms and online stores",
      "Business management systems",
      "School management systems",
      "Customer portals and booking systems",
      "API development and third-party integrations",
      "Database design and backend engineering",
      "Legacy software modernization",
      "Cloud deployment and maintenance",
    ],
    products: [
      "VEX Commerce — E-commerce management platform",
      "VEX Business — Business operations and management platform",
      "VEX School — School administration and management system",
      "VEX Connect — API and integration management platform",
    ],
  },
  {
    title: "AI, Agentic Automation & ASaaS",
    description:
      "Intelligent software and authorized AI agents that execute useful business workflows.",
    sectionLabel: "Solutions we offer",
    solutions: [
      "AI agent development and deployment",
      "Agentic workflow automation",
      "AI-powered customer support",
      "AI-powered sales and lead management",
      "Business process automation",
      "Document processing and data extraction",
      "Internal AI assistants",
      "AI integration into existing business systems",
      "Custom multi-agent systems",
      "AI consulting and implementation",
    ],
    products: [
      "VEX Director — AI-agent workforce orchestration and management",
      "VEX Assistant — Intelligent business assistant",
      "VEX Automate — Workflow automation platform",
      "VEX Support — AI-powered customer support platform",
      "VEX Intelligence — Business intelligence and AI reporting",
      "VEX Agent Cloud — Hosted agent infrastructure and deployment",
    ],
  },
  {
    title: "Cybersecurity & Digital Infrastructure",
    description:
      "Security assessments, resilient infrastructure, and practical technology protection.",
    sectionLabel: "Solutions we offer",
    solutions: [
      "Authorized security assessments",
      "Website and application security reviews",
      "Vulnerability assessments",
      "Network security assessments",
      "Cloud infrastructure security",
      "Security awareness training",
      "Backup and disaster recovery planning",
      "System hardening",
      "Security monitoring implementation",
      "IT infrastructure consulting",
    ],
    products: [
      "VEX Shield — Security monitoring and protection platform",
      "VEX Audit — Automated security assessment and reporting",
      "VEX Monitor — Infrastructure and system monitoring",
      "VEX Vault — Secure document and credential management",
    ],
  },
  {
    title: "Research & Emerging Technologies",
    description:
      "Long-term research that turns validated technical possibilities into useful products.",
    sectionLabel: "Research areas",
    solutions: [
      "Advanced AI and autonomous agents",
      "Multi-agent intelligence",
      "Cybersecurity research",
      "Intelligent computing",
      "Robotics and automation",
      "Financial technology",
      "AR/VR and spatial computing",
      "Distributed systems",
      "Emerging software architectures",
    ],
    products: [
      "VEX Research Lab — Research projects and experimental technologies",
      "VEX Robotics — Robotics and intelligent automation projects",
      "VEX Spatial — AR/VR and spatial computing experiences",
      "VEX Intelligence Core — Experimental intelligent-agent infrastructure",
    ],
  },
  {
    title: "Technology Consulting & Digital Transformation",
    description:
      "Clear technology strategy and implementation support for organizations changing how they work.",
    sectionLabel: "Solutions we offer",
    solutions: [
      "Digital transformation consulting",
      "Technology strategy and planning",
      "Business technology assessments",
      "Software selection and implementation",
      "Cloud migration planning",
      "IT infrastructure planning",
      "AI adoption consulting",
      "Technical project management",
      "Technology training and workshops",
    ],
    products: [
      "VEX Advisory — Digital transformation and technology advisory platform",
      "VEX Learn — Technology learning and professional development platform",
      "VEX Insights — Technology research, reports, and industry intelligence",
    ],
  },
];

function searchableText(division: SolutionDivision) {
  return normalizeSearchText(
    [division.title, division.description, division.sectionLabel].join(" "),
  );
}

const indexedDivisions = divisions.map((division) => ({
  division,
  searchText: searchableText(division),
  solutions: division.solutions.map((solution) => ({
    value: solution,
    searchText: normalizeSearchText(solution),
  })),
  products: division.products.map((product) => ({
    value: product,
    searchText: normalizeSearchText(product),
  })),
}));

export default function AllSolutionsPage() {
  const [query, setQuery] = useState("");
  const trimmedQuery = query.trim();
  const queryTokens = searchTokens(query);

  const filteredDivisions = useMemo(() => {
    if (!queryTokens.length) return divisions;

    return indexedDivisions
      .map((division) => {
        const divisionMatches = matchesSearchTokens(division.searchText, queryTokens);
        if (divisionMatches) return division.division;

        return {
          ...division.division,
          solutions: division.solutions
            .filter(({ searchText }) => matchesSearchTokens(searchText, queryTokens))
            .map(({ value }) => value),
          products: division.products
            .filter(({ searchText }) => matchesSearchTokens(searchText, queryTokens))
            .map(({ value }) => value),
        };
      })
      .filter((division) => division.solutions.length > 0 || division.products.length > 0);
  }, [queryTokens]);

  const resultCount = filteredDivisions.reduce(
    (count, division) => count + division.solutions.length + division.products.length,
    0,
  );

  return (
    <div className="min-h-screen bg-[oklch(0.994_0_0)] font-[Lexend] font-light text-[oklch(0.22_0_0)]">
      <header className="border-b border-[oklch(0.289_0_0/0.10)] bg-[oklch(0.994_0_0)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <a
            href="/"
            aria-label="VEXNOVA LABS home"
            className="text-sm font-semibold tracking-[0.13em] text-[oklch(0.22_0_0)] transition-colors hover:text-[oklch(0.543_0.159_41)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-4"
          >
            VEXNOVA LABS
          </a>
          <nav aria-label="Solutions page navigation" className="flex items-center gap-3 sm:gap-6">
            <a
              href="/#solutions"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[oklch(0.37_0_0)] transition-colors hover:text-[oklch(0.543_0.159_41)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-4"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              <span>Homepage solutions</span>
            </a>
            <a
              href="/work-with-us"
              className="hidden min-h-11 items-center border-b border-[oklch(0.543_0.159_41)] py-2 text-sm font-semibold text-[oklch(0.43_0.14_39)] transition-colors hover:text-[oklch(0.34_0.13_38)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-4 sm:inline-flex"
            >
              Hire us
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section
          aria-labelledby="all-solutions-heading"
          className="px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-4xl text-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 duration-700">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[oklch(0.43_0.14_39)] sm:text-xs">
                VEXNOVA LABS portfolio
              </p>
              <h1
                id="all-solutions-heading"
                className="mx-auto mt-5 max-w-4xl text-[clamp(1.25rem,min(4.25vw,4.25vh),2.3rem)] font-semibold leading-[1.05] tracking-[-0.055em] text-[oklch(0.18_0_0)]"
              >
                Solutions for building, automating, and protecting better systems.
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-relaxed text-[oklch(0.37_0_0)] sm:mt-6 sm:text-lg">
                Explore the full VEXNOVA LABS portfolio across software engineering, intelligent
                automation, cybersecurity, research, and digital transformation.
              </p>
              <div
                aria-hidden="true"
                className="mx-auto mt-5 h-[1.5px] w-[44px] bg-[oklch(0.543_0.159_41)] sm:w-[72px]"
              />
            </div>

            <div role="search" className="mx-auto mt-10 max-w-3xl sm:mt-12">
              <label htmlFor="all-solutions-search" className="sr-only">
                Search all solutions and products
              </label>
              <div className="flex min-h-14 items-center gap-3 rounded-full border border-[oklch(0.289_0_0/0.20)] bg-white px-5 transition-colors focus-within:border-[oklch(0.543_0.159_41)] focus-within:ring-1 focus-within:ring-[oklch(0.543_0.159_41)]">
                <Search
                  className="h-5 w-5 shrink-0 text-[oklch(0.37_0_0/0.65)]"
                  aria-hidden="true"
                />
                <input
                  id="all-solutions-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search solutions, products, or technologies"
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent py-4 text-base text-[oklch(0.22_0_0)] outline-none placeholder:text-[oklch(0.37_0_0/0.55)]"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear solutions search"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[oklch(0.37_0_0/0.65)] transition-colors hover:bg-black/5 hover:text-black focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
              <p className="mt-3 text-center text-xs leading-relaxed text-[oklch(0.37_0_0/0.65)]">
                Search across all five divisions and their proposed solutions.
              </p>
            </div>

            {trimmedQuery ? (
              <p
                className="mt-8 text-center text-sm text-[oklch(0.37_0_0/0.70)]"
                role="status"
                aria-live="polite"
              >
                {resultCount} {resultCount === 1 ? "matching item" : "matching items"} across{" "}
                {filteredDivisions.length}{" "}
                {filteredDivisions.length === 1 ? "division" : "divisions"}.
              </p>
            ) : null}

            <div className="mt-12 space-y-12 sm:mt-16 sm:space-y-16">
              {filteredDivisions.map((division, divisionIndex) => (
                <section
                  key={division.title}
                  aria-labelledby={`division-heading-${divisionIndex}`}
                  className="border-t border-[oklch(0.289_0_0/0.14)] pt-8 sm:pt-10"
                >
                  <div className="grid gap-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-12">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[oklch(0.43_0.14_39)]">
                        {String(divisionIndex + 1).padStart(2, "0")}
                      </p>
                      <h2
                        id={`division-heading-${divisionIndex}`}
                        className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.035em] text-[oklch(0.18_0_0)] sm:text-3xl"
                      >
                        {division.title}
                      </h2>
                      <p className="mt-4 max-w-md text-sm leading-relaxed text-[oklch(0.37_0_0)] sm:text-base">
                        {division.description}
                      </p>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-2">
                      {division.solutions.length > 0 ? (
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[oklch(0.43_0.14_39)]">
                            {division.sectionLabel}
                          </h3>
                          <ul className="mt-4 space-y-3">
                            {division.solutions.map((solution) => (
                              <li
                                key={solution}
                                className="flex gap-3 text-sm leading-relaxed text-[oklch(0.28_0_0)] sm:text-base"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[oklch(0.543_0.159_41)]"
                                />
                                <span>{solution}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                      {division.products.length > 0 ? (
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[oklch(0.43_0.14_39)]">
                            Potential products
                          </h3>
                          <ul className="mt-4 space-y-3">
                            {division.products.map((product) => (
                              <li
                                key={product}
                                className="flex gap-3 text-sm leading-relaxed text-[oklch(0.28_0_0)] sm:text-base"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full border border-[oklch(0.543_0.159_41)]"
                                />
                                <span>{product}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </section>
              ))}
            </div>

            {filteredDivisions.length === 0 ? (
              <div className="mt-12 border-y border-[oklch(0.289_0_0/0.14)] py-12 text-center">
                <h2 className="text-xl font-semibold text-[oklch(0.18_0_0)]">
                  No matching solution found.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[oklch(0.37_0_0)]">
                  Try a term such as “automation”, “school”, “security”, “robotics”, or “cloud”.
                </p>
              </div>
            ) : null}
          </div>
        </section>

        <section
          aria-labelledby="all-solutions-cta-heading"
          className="px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12"
        >
          <div className="mx-auto max-w-7xl border-t border-[oklch(0.289_0_0/0.14)] pt-8 text-center sm:pt-10">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[oklch(0.43_0.14_39)]">
              Ready to get started?
            </p>
            <h2
              id="all-solutions-cta-heading"
              className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-3xl"
            >
              Discuss your requirements
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[oklch(0.37_0_0)] sm:text-base">
              Tell VEXNOVA LABS what you are building, automating, researching, or transforming.
            </p>
            <a
              href="https://wa.me/254798303978?text=Hello%20VEXNOVA%20LABS%2C%20I%20would%20like%20to%20discuss%20your%20solutions."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[oklch(0.289_0_0/0.14)] bg-white px-5 py-2.5 text-sm font-medium text-[oklch(0.22_0_0)] shadow-[0_1px_4px_oklch(0.289_0_0/0.08)] transition-transform hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-2"
            >
              Discuss on WhatsApp
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
