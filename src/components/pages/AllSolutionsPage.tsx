import { ArrowLeft, ArrowUpRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { matchesSearchTokens, normalizeSearchText, searchTokens } from "@/lib/search";
import { Footer } from "../Footer";

type SolutionDivision = {
  title: string;
  description?: string;
  solutions: string[];
  products: string[];
  keywords: string;
};

type WheelCard = {
  num: string;
  label: string;
  image: string;
};

const divisions: SolutionDivision[] = [
  {
    title: "Software Engineering & Development",
    solutions: [
      "Custom website design and development",
      "E-commerce platforms and online stores",
      "Full-stack web applications and customer portals",
      "REST & GraphQL API architecture and integrations",
    ],
    products: [
      "VEX Commerce — E-commerce management platform",
      "VEX Studio — Modular business site starter kits",
      "VEX Sync — Unified inventory and order API hub",
    ],
    keywords: "software engineering development custom website web apps ecommerce online stores vex commerce client portal mobile api",
  },
  {
    title: "Intelligent Automation & AI",
    solutions: [
      "AI workflow automation and multi-step orchestration",
      "Private RAG knowledge bases and internal copilots",
      "WhatsApp, email, and support desk automation",
      "Team AI literacy and applied prompt engineering training",
    ],
    products: [
      "VEX Intelligence — Local-first company RAG assistant",
      "VEX Flow — Ready-to-run business automation templates",
      "VEX Desk — Automated client intake and triage engine",
    ],
    keywords: "intelligent automation ai workflows agents rag knowledge base whatsapp crm chatbots document processing training",
  },
  {
    title: "Cybersecurity & Digital Protection",
    solutions: [
      "Web application and infrastructure security assessments",
      "Network hardening, firewalling, and endpoint protection",
      "Automated backup, disaster recovery, and uptime monitoring",
      "Identity, access control, and security hygiene audits",
    ],
    products: [
      "VEX Shield — Continuous website and SSL health monitor",
      "VEX Vault — Encrypted backup and recovery checklists",
    ],
    keywords: "cybersecurity digital protection audits network hardening endpoint security backup recovery compliance zero trust",
  },
  {
    title: "Research & Innovation",
    solutions: [
      "Small language model (SLM) experimentation and quantization",
      "Rapid technical prototyping and feasibility sprints",
      "Applied benchmarks for edge and low-bandwidth deployments",
    ],
    products: [
      "VXLM Tiny — Ultra-compact byte-level experimental LM",
      "VEX Lab Notes — Open engineering benchmarks and guides",
    ],
    keywords: "research innovation vxlm tiny language models edge ai benchmarks prototyping experiments",
  },
  {
    title: "Digital Transformation & Advisory",
    solutions: [
      "Technology roadmaps and systems consolidation audits",
      "Cloud migration, hosting optimization, and speed tuning",
      "Ongoing IT support, maintenance, and staff onboarding",
    ],
    products: [
      "VEX Care — Monthly IT support and performance retainers",
      "VEX Pulse — Executive operations and KPI dashboard kit",
    ],
    keywords: "digital transformation advisory it support cloud migration operations strategy training analytics",
  },
];

const wheelCardData: [string, string, string][] = [
  ["01", "Web Engineering", "systems"],
  ["02", "AI Workflows", "ai"],
  ["03", "Infrastructure", "infra"],
  ["04", "Studio Systems", "studio"],
  ["05", "VEX Commerce", "systems"],
  ["06", "RAG Assistants", "ai"],
  ["07", "Security Ops", "infra"],
  ["08", "Product Design", "studio"],
  ["09", "API Architecture", "systems"],
  ["10", "VXLM Research", "ai"],
  ["11", "Cloud & Uptime", "infra"],
  ["12", "Advisory", "studio"],
];

const wheelCards: WheelCard[] = wheelCardData.map(([num, label, image]) => ({
  num,
  label,
  image: `/images/solutions-wheel/${image}.jpg`,
}));

function WheelAnimation() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pausedRef.current = prefersReducedMotion;
    let width = hero.clientWidth || window.innerWidth;
    let height = hero.clientHeight || 580;
    let cardWidth = 152;
    let isMobile = width < 720;
    let autoPhase = 0;
    let lastTime = performance.now();
    let smoothScrollOffset = 0;
    let targetParallaxX = 0;
    let smoothParallaxX = 0;
    let frame = 0;

    const cards = wheelCards.map((card) => {
      const element = document.createElement("div");
      element.className = "solutions-wheel-card";
      element.style.backgroundImage = `url(${card.image})`;
      element.innerHTML = `<span class="solutions-wheel-card-num">${card.num}</span><span class="solutions-wheel-card-label">${card.label}</span>`;
      stage.appendChild(element);
      return element;
    });

    const measure = () => {
      width = hero.clientWidth || window.innerWidth;
      height = hero.clientHeight || 580;
      isMobile = width < 720;
      cardWidth = isMobile ? Math.min(width * 0.28, 128) : Math.min(Math.max(width * 0.115, 134), 178);
      stage.style.setProperty("--solutions-wheel-card-width", `${cardWidth}px`);
    };

    const angleStep = (radius: number) => {
      const chord = (cardWidth * 1.08) / (2 * radius);
      return 2 * Math.asin(Math.min(0.95, chord)) * (180 / Math.PI);
    };

    const wheelPose = (index: number, rotationSlots: number) => {
      const radius = isMobile ? width * 1.05 : Math.min(width * 0.62, 860);
      const step = angleStep(radius);
      const mod = (((index + rotationSlots) % 12) + 12) % 12;
      const degrees = (mod - 5.5) * step;
      const radians = (degrees * Math.PI) / 180;
      const x = width * 0.5 + radius * Math.sin(radians);
      const y = (isMobile ? height * 0.42 : height * 0.46) + radius - radius * Math.cos(radians);
      const absoluteDegrees = Math.abs(degrees);
      let opacity = absoluteDegrees < 68 ? 1 - Math.max(0, (absoluteDegrees - 42) / 26) : 0;
      opacity *= 0.34 + 0.52 * Math.min(1, absoluteDegrees / 28);
      const scale = 0.94 + 0.08 * (1 - Math.min(1, absoluteDegrees / 58));
      return { x, y, degrees, opacity, scale };
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      targetParallaxX = ((event.clientX - rect.left) / rect.width - 0.5) * 24;
    };
    const onPointerLeave = () => {
      targetParallaxX = 0;
    };
    const onResize = () => measure();

    const tick = (now: number) => {
      const delta = Math.min(64, Math.max(1, now - lastTime)) / 1000;
      lastTime = now;
      if (!pausedRef.current) autoPhase += delta * 0.28;
      const targetScroll = (window.scrollY / Math.max(1, height)) * 2.2;
      smoothScrollOffset += (targetScroll - smoothScrollOffset) * Math.min(1, delta * 6);
      smoothParallaxX += (targetParallaxX - smoothParallaxX) * Math.min(1, delta * 5);
      const rotationSlots = -(autoPhase + smoothScrollOffset);

      cards.forEach((element, index) => {
        const pose = wheelPose(index, rotationSlots);
        const x = pose.x + smoothParallaxX * (pose.opacity * 0.5);
        element.style.transform = `translate3d(${x.toFixed(1)}px, ${pose.y.toFixed(1)}px, 0) rotate(${pose.degrees.toFixed(2)}deg) scale(${pose.scale.toFixed(3)})`;
        element.style.opacity = pose.opacity.toFixed(3);
        element.style.zIndex = pose.degrees < 0 ? String(index + 1) : String(20 - index);
      });
      frame = requestAnimationFrame(tick);
    };

    measure();
    setPaused(prefersReducedMotion);
    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      stage.replaceChildren();
    };
  }, []);

  const togglePaused = () => setPaused((current) => {
    const next = !current;
    pausedRef.current = next;
    return next;
  });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const button = hero.querySelector<HTMLButtonElement>("[data-motion-toggle]");
    if (button) button.setAttribute("aria-pressed", String(paused));
  }, [paused]);

  return (
    <section ref={heroRef} className="solutions-wheel-hero" aria-labelledby="all-solutions-heading">
      <div ref={stageRef} className="solutions-wheel-stage" aria-hidden="true" />
      <div className="solutions-wheel-scrim" aria-hidden="true" />
      <div className="solutions-wheel-content">
        <p className="solutions-wheel-eyebrow">VEXNOVA LABS portfolio</p>
        <h1 id="all-solutions-heading" className="solutions-wheel-title">
          Solutions for building, automating, and protecting better systems.
        </h1>
        <p className="solutions-wheel-subtitle">
          Explore the full VEXNOVA LABS portfolio across software engineering, intelligent automation, cybersecurity, research, and digital transformation.
        </p>
        <div className="solutions-wheel-rule" aria-hidden="true" />
      </div>
      <button
        type="button"
        data-motion-toggle
        className={`solutions-wheel-motion ${paused ? "is-paused" : ""}`}
        aria-label={paused ? "Resume orbit" : "Pause orbit"}
        aria-pressed={paused}
        onClick={togglePaused}
      >
        <span className="solutions-wheel-motion-dot" aria-hidden="true" />
        {paused ? "Resume orbit" : "Pause orbit"}
      </button>
    </section>
  );
}

function searchableText(division: SolutionDivision) {
  return normalizeSearchText([division.title, division.description ?? "", division.keywords].join(" "));
}

const indexedDivisions = divisions.map((division) => ({
  division,
  searchText: searchableText(division),
  solutions: division.solutions.map((value) => ({ value, searchText: normalizeSearchText(value) })),
  products: division.products.map((value) => ({ value, searchText: normalizeSearchText(value) })),
}));

export default function AllSolutionsPage() {
  const [query, setQuery] = useState("");
  const queryTokens = searchTokens(query);

  const filteredDivisions = useMemo(() => {
    if (!queryTokens.length) return divisions;

    return indexedDivisions
      .map(({ division, searchText, solutions, products }) => {
        const divisionMatches = matchesSearchTokens(searchText, queryTokens);
        const matchingSolutions = solutions.filter((item) => matchesSearchTokens(item.searchText, queryTokens));
        const matchingProducts = products.filter((item) => matchesSearchTokens(item.searchText, queryTokens));
        const hasItemMatches = matchingSolutions.length > 0 || matchingProducts.length > 0;
        return {
          ...division,
          solutions: (hasItemMatches ? matchingSolutions : divisionMatches ? solutions : []).map((item) => item.value),
          products: (hasItemMatches ? matchingProducts : divisionMatches ? products : []).map((item) => item.value),
        };
      })
      .filter((division) => division.solutions.length > 0 || division.products.length > 0);
  }, [queryTokens]);

  const resultCount = filteredDivisions.reduce((count, division) => count + division.solutions.length + division.products.length, 0);
  const trimmedQuery = query.trim();

  return (
    <div className="min-h-screen bg-[oklch(0.994_0_0)] font-[Lexend] font-light text-[oklch(0.22_0_0)]">
      <header className="border-b border-[oklch(0.289_0_0/0.10)] bg-[oklch(0.994_0_0)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <a href="/" aria-label="VEXNOVA LABS home" className="text-sm font-semibold tracking-[0.13em] text-[oklch(0.22_0_0)] transition-colors hover:text-[oklch(0.543_0.159_41)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-4">
            VEXNOVA LABS
          </a>
          <nav aria-label="Solutions page navigation" className="flex items-center gap-3 sm:gap-6">
            <a href="/#solutions" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[oklch(0.37_0_0)] transition-colors hover:text-[oklch(0.543_0.159_41)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-4">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              <span>Homepage solutions</span>
            </a>
            <a href="/work-with-us" className="hidden min-h-11 items-center border-b border-[oklch(0.543_0.159_41)] py-2 text-sm font-semibold text-[oklch(0.43_0.14_39)] transition-colors hover:text-[oklch(0.34_0.13_38)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-4 sm:inline-flex">
              Hire us
            </a>
          </nav>
        </div>
      </header>

      <main>
        <WheelAnimation />
        <section className="px-5 pb-14 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24" aria-label="Portfolio search and divisions">
          <div className="mx-auto max-w-7xl">
            <div role="search" className="mx-auto max-w-3xl -translate-y-8 sm:-translate-y-10">
              <label htmlFor="all-solutions-search" className="sr-only">Search all solutions and products</label>
              <div className="solutions-wheel-search-wrap">
                <Search className="solutions-wheel-search-icon" aria-hidden="true" />
                <input id="all-solutions-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search solutions, products, or technologies" autoComplete="off" className="solutions-wheel-search-input" />
                {query ? <button type="button" onClick={() => setQuery("")} aria-label="Clear solutions search" className="solutions-wheel-search-clear"><X className="h-4 w-4" aria-hidden="true" /></button> : null}
              </div>
              <p className="mt-3 text-center text-xs leading-relaxed text-[oklch(0.37_0_0/0.65)]">Search across all five divisions and their proposed solutions.</p>
            </div>

            {trimmedQuery ? <p className="mt-2 text-center text-sm text-[oklch(0.37_0_0/0.70)]" role="status" aria-live="polite">{resultCount} {resultCount === 1 ? "matching item" : "matching items"} across {filteredDivisions.length} {filteredDivisions.length === 1 ? "division" : "divisions"}.</p> : null}

            <div className="mt-8 space-y-12 sm:mt-12 sm:space-y-16">
              {filteredDivisions.map((division, divisionIndex) => (
                <section key={division.title} aria-labelledby={`division-heading-${divisionIndex}`} className="border-t border-[oklch(0.289_0_0/0.14)] pt-8 sm:pt-10">
                  <div className="grid gap-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-12">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[oklch(0.43_0.14_39)]">{String(divisionIndex + 1).padStart(2, "0")}</p>
                      <h2 id={`division-heading-${divisionIndex}`} className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.035em] text-[oklch(0.18_0_0)] sm:text-3xl">{division.title}</h2>
                    </div>
                    <div className="grid gap-8 sm:grid-cols-2">
                      {division.solutions.length > 0 ? <SolutionList heading="Solutions we offer" values={division.solutions} solid /> : null}
                      {division.products.length > 0 ? <SolutionList heading="Potential products" values={division.products} /> : null}
                    </div>
                  </div>
                </section>
              ))}
            </div>

            {filteredDivisions.length === 0 ? <div className="mt-12 border-y border-[oklch(0.289_0_0/0.14)] py-12 text-center" role="status"><h2 className="text-xl font-semibold text-[oklch(0.18_0_0)]">No matching solution found.</h2><p className="mt-2 text-sm leading-relaxed text-[oklch(0.37_0_0)]">Try a term such as “AI”, “e-commerce”, “security”, or “support”.</p></div> : null}
          </div>
        </section>
        <section aria-labelledby="all-solutions-cta-heading" className="px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
          <div className="mx-auto max-w-7xl border-t border-[oklch(0.289_0_0/0.14)] pt-8 text-center sm:pt-10">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[oklch(0.43_0.14_39)]">Ready to get started?</p>
            <h2 id="all-solutions-cta-heading" className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-3xl">Discuss your requirements</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[oklch(0.37_0_0)] sm:text-base">Tell VEXNOVA LABS what you are building, automating, researching, or transforming.</p>
            <a href="https://wa.me/254798303978?text=Hello%20VEXNOVA%20LABS%2C%20I%20would%20like%20to%20discuss%20your%20solutions." target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[oklch(0.289_0_0/0.14)] bg-white px-5 py-2.5 text-sm font-medium text-[oklch(0.22_0_0)] shadow-[0_1px_4px_oklch(0.289_0_0/0.08)] transition-transform hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-2">Discuss on WhatsApp <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function SolutionList({ heading, values, solid = false }: { heading: string; values: string[]; solid?: boolean }) {
  return <div><h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[oklch(0.43_0.14_39)]">{heading}</h3><ul className="mt-4 space-y-3">{values.map((value) => <li key={value} className="flex gap-3 text-sm leading-relaxed text-[oklch(0.28_0_0)] sm:text-base"><span aria-hidden="true" className={solid ? "mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[oklch(0.543_0.159_41)]" : "mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full border border-[oklch(0.543_0.159_41)]"} /><span>{value}</span></li>)}</ul></div>;
}
