import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { useReducedMotion } from "framer-motion";

import { Footer } from "../Footer";
import { buildProjectEnquiryHref, emailHref, whatsappHref } from "@/lib/enquiryLinks";

const enquiryTopics = [
  "Software Engineering & Development",
  "Intelligent Automation & AI",
  "Cybersecurity & Digital Protection",
  "Research & Innovation",
  "Digital Transformation & Advisory",
];

export default function WorkWithUsPage() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [draftStatus, setDraftStatus] = useState("");
  const reducedMotion = useReducedMotion();

  const toggleTopic = (topic: string) => {
    setSelectedTopics((current) =>
      current.includes(topic) ? current.filter((item) => item !== topic) : [...current, topic],
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const draftHref = buildProjectEnquiryHref({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
      topics: selectedTopics,
    });

    setDraftStatus(
      "Your email app should open with an editable draft. It has not been sent; press Send in your email app. If nothing opened, use the direct email link below.",
    );
    window.location.assign(draftHref);
  };

  return (
    <div className="min-h-screen bg-[#f5f3ef] text-[#171411]">
      <main>
        <section
          className="relative isolate min-h-svh overflow-hidden bg-[#171411] text-white"
          aria-labelledby="work-with-us-heading"
        >
          {reducedMotion ? (
            <img
              src="/videos/work-with-us-background-poster.webp"
              alt=""
              aria-hidden="true"
              width={1280}
              height={720}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/videos/work-with-us-background-poster.webp"
              aria-hidden="true"
            >
              <source src="/videos/work-with-us-background.mp4" type="video/mp4" />
            </video>
          )}
          <div className="absolute inset-0 bg-black/35" aria-hidden="true" />
          <div
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,10,9,0.72)_0%,rgba(12,10,9,0.48)_45%,rgba(12,10,9,0.58)_100%)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(0deg,rgba(12,10,9,0.42)_0%,transparent_35%)]"
            aria-hidden="true"
          />

          <header className="absolute inset-x-0 top-0 z-20 border-b border-white/15 bg-black/10 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
              <a
                href="/"
                aria-label="VEXNOVA LABS home"
                className="whitespace-nowrap font-bagel text-base tracking-wider transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-lg"
              >
                VEXNOVA LABS
              </a>

              <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
                <a
                  href="/#hero"
                  className="text-sm font-medium text-white/80 transition hover:text-white"
                >
                  Home
                </a>
                <a
                  href="/#about"
                  className="text-sm font-medium text-white/80 transition hover:text-white"
                >
                  About
                </a>
                <a
                  href="/#solutions"
                  className="text-sm font-medium text-white/80 transition hover:text-white"
                >
                  Solutions
                </a>
                <a
                  href="/team"
                  className="text-sm font-medium text-white/80 transition hover:text-white"
                >
                  Team
                </a>
              </nav>

              <a
                href="#conversation"
                className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#171411] transition hover:bg-[#f2a28d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-5 sm:text-sm"
              >
                Start a project
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </header>

          <div className="relative z-10 mx-auto grid min-h-svh w-full max-w-7xl items-center gap-8 px-5 pb-10 pt-24 sm:px-8 sm:pb-12 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(27rem,0.92fr)] lg:gap-14 lg:px-12 lg:pb-10 lg:pt-24">
            <div className="max-w-2xl py-4 lg:py-10">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#f2a28d]">
                <span className="h-px w-7 bg-[#f2a28d]" aria-hidden="true" />
                Hire VEXNOVA LABS
              </p>
              <h1
                id="work-with-us-heading"
                className="mt-5 max-w-2xl text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-[5.25rem]"
              >
                Useful ideas deserve room to move.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/78 sm:text-lg">
                Bring us the challenge, ambition, or next idea. We&apos;ll help shape a practical
                next step with technology, systems, and support.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/60 sm:text-sm">
                <span>Technology</span>
                <span className="text-[#f2a28d]" aria-hidden="true">
                  ·
                </span>
                <span>Creativity</span>
                <span className="text-[#f2a28d]" aria-hidden="true">
                  ·
                </span>
                <span>Real-world progress</span>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/90 underline decoration-white/35 underline-offset-4 transition hover:text-[#f2a28d] hover:decoration-[#f2a28d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Prefer WhatsApp? Message us
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <section
              id="conversation"
              className="scroll-mt-6 rounded-[1.75rem] border border-white/70 bg-[#fbfaf7] p-5 text-[#171411] shadow-[0_24px_90px_rgba(0,0,0,0.28)] sm:p-7 lg:p-8"
              aria-labelledby="conversation-heading"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a72d26]">
                    Let&apos;s talk
                  </p>
                  <h2
                    id="conversation-heading"
                    className="mt-2 text-2xl font-bold tracking-[-0.04em] sm:text-3xl"
                  >
                    Tell us what you&apos;re building.
                  </h2>
                </div>
                <span className="rounded-full border border-[#171411]/10 px-3 py-1.5 text-xs font-medium text-[#625b53]">
                  Your next step starts here
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-b border-[#171411]/10 pb-5 text-sm">
                <a
                  href={emailHref}
                  className="inline-flex items-center gap-2 font-medium text-[#625b53] transition hover:text-[#a72d26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a72d26]"
                >
                  <Mail size={15} aria-hidden="true" />
                  vexnovaservice@gmail.com
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#625b53] transition hover:text-[#a72d26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a72d26]"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  WhatsApp
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-semibold" htmlFor="project-name">
                    Your name
                    <input
                      id="project-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={120}
                      placeholder="Name"
                      className="mt-2 h-11 w-full rounded-xl border border-[#171411]/15 bg-white px-3 text-sm font-normal text-[#171411] outline-none transition placeholder:text-[#625b53]/60 focus:border-[#a72d26] focus:ring-2 focus:ring-[#a72d26]/15"
                    />
                  </label>
                  <label className="block text-sm font-semibold" htmlFor="project-email">
                    Email address
                    <input
                      id="project-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      placeholder="you@example.com"
                      className="mt-2 h-11 w-full rounded-xl border border-[#171411]/15 bg-white px-3 text-sm font-normal text-[#171411] outline-none transition placeholder:text-[#625b53]/60 focus:border-[#a72d26] focus:ring-2 focus:ring-[#a72d26]/15"
                    />
                  </label>
                </div>

                <fieldset>
                  <legend className="text-sm font-semibold">What would you like help with?</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {enquiryTopics.map((topic) => {
                      const selected = selectedTopics.includes(topic);
                      return (
                        <button
                          key={topic}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleTopic(topic)}
                          className={`min-h-9 rounded-full border px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a72d26] sm:text-sm ${
                            selected
                              ? "border-[#a72d26] bg-[#a72d26] text-white"
                              : "border-[#171411]/15 bg-white text-[#625b53] hover:border-[#a72d26]/50 hover:text-[#171411]"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <label className="block text-sm font-semibold" htmlFor="project-message">
                  A little about your project
                  <textarea
                    id="project-message"
                    name="message"
                    required
                    maxLength={4000}
                    rows={3}
                    placeholder="What are you hoping to make easier, build, or improve?"
                    className="mt-2 w-full resize-y rounded-xl border border-[#171411]/15 bg-white px-3 py-2.5 text-sm font-normal leading-relaxed text-[#171411] outline-none transition placeholder:text-[#625b53]/60 focus:border-[#a72d26] focus:ring-2 focus:ring-[#a72d26]/15"
                  />
                </label>

                <button
                  type="submit"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#a72d26] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#85231f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a72d26]"
                >
                  Prepare email draft
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <p className="text-center text-xs leading-relaxed text-[#625b53]">
                  This opens an editable email draft. Nothing is sent until you press Send in your
                  email app.
                </p>
                {draftStatus ? (
                  <p
                    role="status"
                    aria-live="polite"
                    className="rounded-xl bg-[#f2e8df] px-3 py-2 text-xs leading-relaxed text-[#4f3d34]"
                  >
                    {draftStatus}
                  </p>
                ) : null}
              </form>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
