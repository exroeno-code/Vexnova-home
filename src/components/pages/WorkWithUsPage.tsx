import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, Mail, Menu, MessageCircle, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Footer } from "../Footer";
import { emailHref, whatsappHref } from "../Contact";

const collaborationPaths = [
  {
    number: "01",
    title: "Build a digital foundation",
    description:
      "Websites, systems, and dependable technology that give your organization a stronger place to start.",
  },
  {
    number: "02",
    title: "Make operations work harder",
    description:
      "Practical automation and AI workflows that remove friction, improve visibility, and free your team to focus.",
  },
  {
    number: "03",
    title: "Create something distinct",
    description:
      "Creative digital experiences that make your message clearer, your offer stronger, and your next step easier.",
  },
];

const processSteps: Array<[number: string, title: string, description: string]> = [
  ["01", "Tell us what is moving", "Share the idea, challenge, or opportunity in front of you."],
  [
    "02",
    "Shape the useful next step",
    "We clarify the scope, priorities, and the technology that makes sense.",
  ],
  [
    "03",
    "Move from plan to progress",
    "You get a focused team and a clear path from first build to handover.",
  ],
];

export default function WorkWithUsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  const reveal = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
        };

  return (
    <div className="min-h-screen bg-[#f5f3ef] text-[#171411]">
      <header className="absolute left-0 right-0 top-0 z-50 border-b border-white/15 bg-black/10 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <a
            href="/"
            aria-label="Vexnova Labs home"
            className="font-bagel text-base tracking-wider transition-opacity hover:opacity-75 sm:text-lg"
          >
            VEXNOVA LABS
          </a>

          <nav aria-label="Hire Us navigation" className="hidden items-center gap-8 md:flex">
            <a href="/" className="text-sm font-medium text-white/90 transition hover:text-white">
              Home
            </a>
            <a
              href="#conversation"
              className="text-sm font-medium text-white/90 transition hover:text-white"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
          >
            {isMenuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>

        {isMenuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-white/15 bg-[#171411]/95 px-5 py-4 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              <a
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-white transition hover:bg-white/10"
              >
                Home
              </a>
              <a
                href="#conversation"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-white transition hover:bg-white/10"
              >
                Contact
              </a>
            </div>
          </nav>
        ) : null}
      </header>

      <main>
        <section
          className="relative flex min-h-[min(780px,92vh)] items-end overflow-hidden bg-[#171411] text-white"
          aria-labelledby="work-with-us-heading"
        >
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/videos/work-with-us-background.mp4" type="video/mp4" />
          </video>
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,10,9,0.34)_0%,rgba(11,10,9,0.18)_38%,rgba(11,10,9,0.88)_100%)]"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-black/10" aria-hidden="true" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
            <motion.div {...reveal()} className="max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/70">
                Work with VexNova
              </p>
              <h1
                id="work-with-us-heading"
                className="mt-6 max-w-4xl text-5xl font-black leading-[0.96] tracking-[-0.06em] sm:text-7xl lg:text-[6.75rem]"
              >
                Useful ideas deserve room to move.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
                Bring us the problem, the ambition, or the next idea. We turn it into practical
                technology and real-world progress.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#conversation"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#171411] transition hover:-translate-y-0.5 hover:bg-[#f2a28d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Start a conversation{" "}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#ways-to-work"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  See how we can help <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
            <p className="mt-16 text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
              Technology · Creativity · Progress
            </p>
          </div>
        </section>

        <section
          id="ways-to-work"
          className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
          aria-labelledby="ways-heading"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div
              {...reveal()}
              className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-800">
                  Ways to work together
                </p>
                <h2
                  id="ways-heading"
                  className="mt-4 max-w-2xl text-4xl font-black leading-tight tracking-[-0.05em] sm:text-5xl lg:text-6xl"
                >
                  From a clear need to a useful outcome.
                </h2>
              </div>
              <p className="max-w-2xl text-lg leading-relaxed text-[#625b53] lg:justify-self-end">
                We work with organizations, founders, teams, and creative partners who want
                technology to do more than look impressive. It should make the next step clearer.
              </p>
            </motion.div>

            <div className="mt-12 grid gap-5 md:grid-cols-3 sm:mt-16">
              {collaborationPaths.map((path, index) => (
                <motion.article
                  {...reveal(index * 0.08)}
                  key={path.number}
                  className="group overflow-hidden rounded-[1.75rem] border border-[#171411]/[0.08] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(40,24,13,0.10)]"
                >
                  <div className="h-1.5 bg-linear-to-r from-[#a72d26] to-[#f2a28d]" />
                  <div className="p-7 sm:p-8 lg:p-9">
                    <span className="font-mono text-sm text-red-800/70">{path.number}</span>
                    <h3 className="mt-8 text-2xl font-bold leading-snug tracking-[-0.025em]">
                      {path.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-[#625b53]">
                      {path.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="bg-[#171411] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28"
          aria-labelledby="process-heading"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div {...reveal()} className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f2a28d]">
                A simple process
              </p>
              <h2
                id="process-heading"
                className="mt-4 text-4xl font-black leading-tight tracking-[-0.05em] sm:text-5xl lg:text-6xl"
              >
                Good collaboration makes progress feel possible.
              </h2>
            </motion.div>
            <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-3 sm:mt-16">
              {processSteps.map(([number, title, description], index) => (
                <motion.article {...reveal(index * 0.08)} key={number}>
                  <span className="font-mono text-sm text-[#f2a28d]">{number}</span>
                  <h3 className="mt-7 text-2xl font-bold tracking-[-0.025em]">{title}</h3>
                  <p className="mt-3 max-w-sm text-base leading-relaxed text-white/65">
                    {description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="conversation"
          className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
          aria-labelledby="conversation-heading"
        >
          <motion.div
            {...reveal()}
            className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[2rem] bg-[#e8ded2] p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end lg:p-16"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-800">
                Let&apos;s make progress
              </p>
              <h2
                id="conversation-heading"
                className="mt-4 max-w-3xl text-4xl font-black leading-tight tracking-[-0.05em] sm:text-5xl lg:text-6xl"
              >
                Have a problem worth solving together?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#625b53] sm:text-lg">
                Tell us what you are working on. We&apos;ll help clarify the opportunity, the next
                step, and the technology it needs.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#171411] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171411]"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Message VexNova
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href={emailHref}
                className="inline-flex w-fit items-center gap-3 rounded-full border border-[#171411]/20 px-6 py-3.5 text-sm font-semibold text-[#171411] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171411]"
              >
                <Mail size={17} aria-hidden="true" />
                Email VexNova
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
