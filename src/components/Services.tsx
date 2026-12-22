import { ArrowUpRight } from "lucide-react";
import { solutionDivisions } from "@/data/solutionPortfolio";

export function Services() {
  return (
    <section
      id="solutions"
      className="scroll-mt-20 bg-white py-20 font-[Lexend] text-black sm:py-24 lg:py-28"
      aria-labelledby="solutions-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="mx-auto mb-14 max-w-4xl text-center sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[oklch(0.43_0.14_39)]">
            VEXNOVA LABS / SOLUTION AREAS
          </p>
          <h2
            id="solutions-heading"
            className="mt-4 text-[clamp(1.8rem,min(4.25vw,4.25vh),3.25rem)] font-semibold leading-[1.05] tracking-[-0.055em] text-[oklch(0.18_0_0)]"
          >
            Five disciplines. One engineering mindset.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[oklch(0.37_0_0)] sm:text-base">
            Explore the areas where VEXNOVA LABS researches, engineers, and develops technology.
            Each engagement is shaped around the problem, the environment, and the people using it.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {solutionDivisions.map((division, index) => (
            <article
              key={division.title}
              className="flex min-h-full flex-col rounded-2xl border border-black/10 bg-[#F7F6F2] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm tracking-[0.16em] text-[oklch(0.43_0.14_39)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-px w-12 bg-[oklch(0.543_0.159_41)]" aria-hidden="true" />
              </div>
              <h3 className="mt-7 text-xl font-semibold leading-tight tracking-[-0.035em] text-[oklch(0.18_0_0)] sm:text-2xl">
                {division.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[oklch(0.37_0_0)]">
                {division.description}
              </p>
              <ul className="mt-5 space-y-2 border-t border-black/10 pt-5 text-sm leading-relaxed text-[oklch(0.28_0_0)]">
                {division.solutions.slice(0, 2).map((solution) => (
                  <li key={solution} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[oklch(0.543_0.159_41)]"
                    />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/solutions"
                aria-label={`Explore ${division.title} solutions`}
                className="mt-auto inline-flex min-h-11 items-center gap-2 pt-6 text-sm font-semibold text-[oklch(0.28_0_0)] underline decoration-[oklch(0.543_0.159_41)] underline-offset-4 transition-colors hover:text-[oklch(0.43_0.14_39)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-4"
              >
                Explore division
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="/solutions"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D4A017] hover:text-black focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-4"
          >
            Explore the full portfolio
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
