import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Footer } from "../Footer";
import { ITSupportServiceCards } from "./ITSupportServiceCards";

const whatsappHref = `https://wa.me/254798303978?text=${encodeURIComponent(
  "Hello VEXNOVA LABS, I would like to discuss a cybersecurity project.",
)}`;
const emailHref = `mailto:vexnovaservice@gmail.com?subject=${encodeURIComponent(
  "Cybersecurity & Digital Protection — VEXNOVA LABS",
)}`;

export default function ITSupportPage() {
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
          <nav aria-label="Service page navigation" className="flex items-center gap-3 sm:gap-6">
            <a
              href="/#solutions"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[oklch(0.37_0_0)] transition-colors hover:text-[oklch(0.543_0.159_41)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-4"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              <span>All solutions</span>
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
          aria-labelledby="it-support-heading"
          className="px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-4xl text-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 duration-700">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[oklch(0.43_0.14_39)] sm:text-xs">
                On-site support · Kakamega & surrounding areas
              </p>
              <h1
                id="it-support-heading"
                className="mx-auto mt-5 max-w-4xl text-[clamp(1.25rem,min(4.25vw,4.25vh),2.3rem)] font-semibold leading-[1.05] tracking-[-0.055em] text-[oklch(0.18_0_0)]"
              >
                Cybersecurity & Digital Protection
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-relaxed text-[oklch(0.37_0_0)] sm:mt-6 sm:text-lg">
                Security assessments, network hardening, firewalling, endpoint protection, backup and recovery planning, uptime monitoring, and identity and access reviews.
              </p>
              <div
                aria-hidden="true"
                className="mx-auto mt-5 h-[1.5px] w-[44px] bg-[oklch(0.543_0.159_41)] sm:w-[72px]"
              />
            </div>

            <section aria-label="Cybersecurity and digital protection services" className="mt-8 sm:mt-10 lg:mt-12">
              <ITSupportServiceCards />
            </section>
          </div>
        </section>

        <section
          aria-labelledby="it-support-cta-heading"
          className="px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12"
        >
          <div className="mx-auto max-w-7xl border-t border-[oklch(0.289_0_0/0.14)] pt-8 text-center sm:pt-10">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[oklch(0.43_0.14_39)]">
                Ready to get started?
              </p>
              <h2
                id="it-support-cta-heading"
                className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-3xl"
              >
                Discuss a Security Project
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[oklch(0.37_0_0)] sm:text-base">
                Contact VEXNOVA LABS to discuss your application, infrastructure, or security requirements.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[oklch(0.289_0_0/0.14)] bg-[oklch(1_0_0)] px-5 py-2.5 text-sm font-medium text-[oklch(0.22_0_0)] shadow-[0_1px_4px_oklch(0.289_0_0/0.08)] transition-transform hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-2"
              >
                Discuss a Security Project on WhatsApp
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href={emailHref}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[oklch(0.289_0_0/0.14)] bg-[oklch(1_0_0)] px-5 py-2.5 text-sm font-medium text-[oklch(0.22_0_0)] shadow-[0_1px_4px_oklch(0.289_0_0/0.08)] transition-transform hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[oklch(0.543_0.159_41)] focus-visible:ring-offset-2"
              >
                vexnovaservice@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
