import { useState } from "react";
import { ArrowDown, ArrowRight, Menu, UserRound, X } from "lucide-react";
import { Footer } from "../Footer";
import { teamRoles } from "../teamRoles";
import teamMember1 from "../../assets/team-member-1.png";
import teamMember2 from "../../assets/team-member-2.png";
import teamMember3 from "../../assets/team-member-3.png";
import teamMember4 from "../../assets/team-member-4.png";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/#solutions" },
  { label: "About", href: "/#about" },
  { label: "Team", href: "/#team" },
  { label: "Join us", href: "/#team" },
  { label: "Hire Us", href: "/work-with-us" },
];

const portraits = [teamMember1, teamMember2, teamMember3, teamMember4];

export default function TeamPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f1ec] text-[#171411]">
      <header className="sticky top-0 z-50 border-b border-[#171411]/10 bg-[#f4f1ec]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <a
            href="/"
            className="font-bagel text-lg tracking-wider text-[#171411] sm:text-xl"
            aria-label="Vexnova Labs home"
          >
            VEXNOVA LABS
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={link.label === "Team" ? "page" : undefined}
                className={`text-sm font-medium transition-colors hover:text-red-800 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4f1ec] ${link.label === "Team" ? "text-red-800" : "text-[#514b45]"}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="/account"
            aria-label="Account"
            title="Account"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#171411]/15 text-[#171411] transition hover:bg-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <UserRound size={20} strokeWidth={1.8} aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="team-mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-0 bg-transparent text-[#171411] shadow-none transition-colors hover:bg-[#171411]/5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 md:hidden"
          >
            {isMenuOpen ? (
              <X size={21} aria-hidden="true" />
            ) : (
              <Menu size={21} aria-hidden="true" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <nav
            id="team-mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-[#171411]/10 bg-[#f4f1ec] px-5 py-4 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navigationLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={link.label === "Team" ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-[#171411] transition-colors hover:bg-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-red-700"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        <section
          aria-labelledby="team-page-heading"
          className="relative overflow-hidden px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-24"
        >
          <div className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-[#e9c7b8]/35 blur-3xl sm:h-96 sm:w-96" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="relative z-10">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-red-800">
                People · Purpose · Progress
              </p>
              <h1
                id="team-page-heading"
                className="mt-6 max-w-3xl text-5xl font-black leading-[0.99] tracking-[-0.055em] sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
              >
                The right people for the right problem.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#514b45] sm:text-xl">
                We bring together clear thinking, practical technology, and hands-on support—so
                every project moves from a real need to a useful result.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#how-we-work"
                  className="inline-flex items-center gap-2 rounded-full bg-[#171411] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-900 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
                >
                  How we work <ArrowDown size={16} aria-hidden="true" />
                </a>
                <a
                  href="/work-with-us#conversation"
                  className="inline-flex items-center gap-2 rounded-full border border-[#171411]/20 px-6 py-3.5 text-sm font-semibold text-[#171411] transition hover:bg-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
                >
                  Start a conversation <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
              <p className="mt-12 text-sm font-medium text-[#625b53]">
                One team, with clear ownership from the first conversation to handover.
              </p>
            </div>

            <div
              className="relative mx-auto aspect-[0.95] w-full max-w-[560px]"
              aria-label="Portrait collage"
            >
              <div className="absolute inset-[10%] rounded-[2.5rem] bg-[#e8ded2] sm:rounded-[3rem]" />
              <div className="absolute left-[4%] top-[4%] h-[65%] w-[48%] overflow-hidden rounded-[2rem] bg-[#d7d0c8] shadow-[0_24px_60px_rgba(40,24,13,0.14)] sm:rounded-[2.5rem]">
                <img
                  src={portraits[0]}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute right-[4%] top-[10%] h-[53%] w-[43%] overflow-hidden rounded-[2rem] bg-[#d5d8d1] shadow-[0_24px_60px_rgba(40,24,13,0.12)] sm:rounded-[2.5rem]">
                <img
                  src={portraits[1]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute bottom-[5%] left-[17%] h-[43%] w-[38%] overflow-hidden rounded-[1.75rem] bg-[#d7d0c8] shadow-[0_24px_60px_rgba(40,24,13,0.12)] sm:rounded-[2.25rem]">
                <img
                  src={portraits[2]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute bottom-[11%] right-[5%] h-[38%] w-[37%] overflow-hidden rounded-[1.75rem] bg-[#d5d8d1] shadow-[0_24px_60px_rgba(40,24,13,0.12)] sm:rounded-[2.25rem]">
                <img
                  src={portraits[3]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute bottom-[40%] left-0 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_32px_rgba(40,24,13,0.12)] sm:px-5 sm:py-4">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-red-800">
                  Vexnova Labs
                </p>
                <p className="mt-1 text-sm font-semibold text-[#171411] sm:text-base">
                  People behind the progress
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
          aria-labelledby="team-approach-heading"
        >
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-800">
                How we work
              </p>
              <h2
                id="team-approach-heading"
                className="mt-4 max-w-2xl text-4xl font-black leading-tight tracking-[-0.045em] sm:text-5xl lg:text-6xl"
              >
                Good work starts with understanding the work.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-[#514b45] lg:justify-self-end">
              Every project needs clear ownership from the first conversation to the final handover.
              We organize around the problem, the technology, and the people who will use it.
            </p>
          </div>

          <div
            id="how-we-work"
            className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-3 sm:mt-16"
          >
            {teamRoles.map((role) => (
              <article
                key={role.number}
                className="group overflow-hidden rounded-[1.75rem] border border-[#171411]/[0.07] bg-[#f8f6f2] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_50px_rgba(40,24,13,0.10)]"
              >
                <div className={`h-1.5 bg-linear-to-r ${role.accent}`} />
                <div className="p-7 sm:p-8 lg:p-9">
                  <span className="font-mono text-sm text-red-800/70">{role.number}</span>
                  <h3 className="mt-8 text-2xl font-bold leading-snug tracking-[-0.025em]">
                    {role.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#625b53]">
                    {role.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
          aria-labelledby="team-cta-heading"
        >
          <div className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[2rem] bg-[#171411] p-8 text-white sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end lg:p-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f2a28d]">
                Let’s make progress
              </p>
              <h2
                id="team-cta-heading"
                className="mt-4 max-w-3xl text-4xl font-black leading-tight tracking-[-0.045em] sm:text-5xl lg:text-6xl"
              >
                Have a problem worth solving together?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                Tell us what you are working on. We’ll help clarify the next step and the people it
                needs.
              </p>
            </div>
            <a
              href="/work-with-us#conversation"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#171411] transition hover:bg-[#f2a28d] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171411]"
            >
              Start a conversation <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
