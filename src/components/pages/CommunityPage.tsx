import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  MessageCircle,
  Radio,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Youtube,
} from "lucide-react";

import { Footer } from "../Footer";
import { SiteNavbar } from "../SiteNavbar";
import {
  accountDirectory,
  communityProfiles,
  contentPillars,
  publishingTargets,
  type CommunityProfile,
} from "./communityData";

type ProfileKey = keyof typeof communityProfiles;

const profileCards: Array<{
  key: ProfileKey;
  label: string;
  title: string;
  description: string;
  icon: typeof MessageCircle;
  status: string;
}> = [
  {
    key: "wa-community",
    label: "WhatsApp Community",
    title: "VEXNOVA LABS Community",
    description:
      "A space for developers, researchers, students, technology enthusiasts, designers and independent thinkers to share knowledge and collaborate.",
    icon: Users,
    status: "To be confirmed",
  },
  {
    key: "wa-updates",
    label: "WhatsApp Channel",
    title: "VEXNOVA LABS | Official Updates",
    description:
      "Follow company announcements, research insights, engineering updates, project progress and confirmed community opportunities.",
    icon: Radio,
    status: "To be confirmed",
  },
  {
    key: "discord",
    label: "Discord (Future)",
    title: "VEXNOVA LABS Tech Hub",
    description:
      "A planned technical collaboration space for developers, engineers, AI enthusiasts, researchers and technology professionals.",
    icon: MessageCircle,
    status: "Planned",
  },
];

const socialCards: Array<{
  key: ProfileKey;
  label: string;
  icon: typeof Linkedin;
  tone: string;
}> = [
  { key: "linkedin", label: "LinkedIn", icon: Linkedin, tone: "text-sky-300" },
  { key: "x", label: "X (Twitter)", icon: X, tone: "text-white" },
  { key: "instagram", label: "Instagram", icon: Instagram, tone: "text-pink-300" },
  { key: "youtube", label: "YouTube", icon: Youtube, tone: "text-red-300" },
  { key: "github", label: "GitHub", icon: Github, tone: "text-white" },
];

function DetailDialog({ profile, onClose }: { profile: CommunityProfile; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus.current?.focus();
    };
  }, [onClose]);

  const copyProfile = async () => {
    const copyText = `${profile.eyebrow} — ${profile.title}\n\n${profile.body}`;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[140] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0b0c] p-6 text-white shadow-2xl sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="community-modal-title"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close profile details"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb48c]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff7a4c]">
          {profile.eyebrow}
        </p>
        <h2 id="community-modal-title" className="mt-2 pr-10 text-2xl font-semibold">
          {profile.title}
        </h2>
        <p className="mt-1 text-xs text-white/50">{profile.status}</p>
        <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-white/80">
          {profile.body}
        </p>
        <div className="mt-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
            {profile.listHeading}
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-xs text-white/75 sm:grid-cols-2">
            {profile.items.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#ff7a4c]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={copyProfile}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-medium text-black transition hover:bg-[#ffe6d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb48c]"
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            {copied ? "Copied" : "Copy official copy"}
          </button>
          <span className="text-[11px] text-white/45">
            Proposed content — handle to be confirmed
          </span>
        </div>
      </section>
    </div>
  );
}

function VortexArtwork() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute left-1/2 top-[2%] h-[min(82vw,62rem)] w-[min(82vw,62rem)] -translate-x-1/2 rounded-full border-[clamp(1.25rem,3vw,3rem)] border-[#ff6e35]/80 shadow-[0_0_80px_20px_rgba(255,84,40,0.25),inset_0_0_70px_rgba(255,77,120,0.35)] motion-safe:animate-[spin_35s_linear_infinite]" />
      <div className="absolute left-1/2 top-[5%] h-[min(72vw,54rem)] w-[min(72vw,54rem)] -translate-x-1/2 rounded-full border-[clamp(0.6rem,1.5vw,1.5rem)] border-[#ff4a67]/50 shadow-[0_0_55px_18px_rgba(255,58,90,0.25)] motion-safe:animate-[spin_24s_linear_infinite_reverse]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(255,105,66,0.5),transparent_32%),radial-gradient(circle_at_15%_95%,rgba(97,40,180,0.32),transparent_36%)]" />
    </div>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff7a4c]">
      {children}
    </p>
  );
}

export default function CommunityPage() {
  const [activeProfile, setActiveProfile] = useState<ProfileKey | null>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const words = ["Community", "Research", "Systems", "Tomorrow"];

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;
    const timer = window.setInterval(
      () => setWordIndex((index) => (index + 1) % words.length),
      2800,
    );
    return () => window.clearInterval(timer);
  }, [words.length]);

  const openProfile = (key: ProfileKey) => setActiveProfile(key);
  const profile = activeProfile ? communityProfiles[activeProfile] : null;

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#ff7a4c] selection:text-black">
      <header
        className="relative min-h-[720px] overflow-hidden px-3 py-3 sm:px-5 sm:py-5"
        aria-labelledby="community-heading"
      >
        <div className="relative flex min-h-[calc(100svh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-white/10 bg-black sm:min-h-[calc(100svh-2.5rem)]">
          <VortexArtwork />
          <SiteNavbar />
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pt-20 text-center sm:px-8">
            <div className="flex min-h-[clamp(4rem,13vw,9rem)] items-center">
              <h1
                id="community-heading"
                className="bg-gradient-to-br from-[#fffaf6] via-[#ffbc98] to-[#ff7a4c] bg-clip-text text-[clamp(3.5rem,13vw,9.25rem)] font-semibold leading-none tracking-[-0.05em] text-transparent"
              >
                {words[wordIndex]}
              </h1>
              <span
                className="ml-2 h-[clamp(2.7rem,9vw,6.75rem)] w-0.5 bg-[#ffb48c] motion-safe:animate-pulse"
                aria-hidden="true"
              />
            </div>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              Stay connected with our work, follow our research and explore the technologies we are
              building.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href="#communities"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-medium text-black transition hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(255,118,56,0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb48c]"
              >
                Join the Community <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#socials"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 text-sm font-medium text-white/90 backdrop-blur transition hover:border-[#ffb48c]/50 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb48c]"
              >
                Follow Our Work <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section
          id="communities"
          className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
          aria-labelledby="communities-heading"
        >
          <div className="max-w-2xl">
            <SectionLabel>Become Part of the Community</SectionLabel>
            <h2
              id="communities-heading"
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-4xl"
            >
              Connect with VEXNOVA LABS
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
              Connect with people interested in AI, software engineering, cybersecurity, research
              and emerging technologies. Exchange ideas, learn from one another and explore
              opportunities to collaborate.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {profileCards.map(({ key, label, title, description, icon: Icon, status }) => (
              <article
                key={key}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-[#ff7a4c]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff7a4c]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {label}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-white/65">
                      {status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">{description}</p>
                  <p className="mt-5 text-xs text-white/50">
                    Details include proposed topics, channels and account status.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openProfile(key)}
                  className="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black transition hover:-translate-y-0.5 hover:shadow-[0_6px_22px_rgba(255,118,56,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb48c]"
                >
                  {key === "discord"
                    ? "View Proposed Channels"
                    : key === "wa-updates"
                      ? "Follow Official Updates"
                      : "Join Our Community"}{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section
          id="socials"
          className="scroll-mt-20 border-y border-white/10 bg-white/[0.02]"
          aria-labelledby="socials-heading"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <div className="flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <SectionLabel>Follow Our Work</SectionLabel>
                <h2
                  id="socials-heading"
                  className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  Official social profiles
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                  Follow VEXNOVA LABS for engineering insights, research updates, project
                  demonstrations and perspectives on emerging technology.
                </p>
              </div>
              <p className="text-xs text-white/45">
                Proposed profile copy — handles to be confirmed
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {socialCards.map(({ key, label, icon: Icon, tone }) => {
                const social = communityProfiles[key];
                if (!social) return null;
                return (
                  <article
                    key={key}
                    className="flex flex-col justify-between rounded-xl border border-white/10 bg-black/60 p-6 transition hover:border-[#ff7a4c]/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${tone}`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                          {label}
                        </span>
                        <span className="text-[10px] text-white/45">To be confirmed</span>
                      </div>
                      <h3 className="mt-3 text-lg font-semibold">{social.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/65">{social.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openProfile(key)}
                      className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-left text-sm font-medium text-[#ff925c] transition hover:text-[#ffb48c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb48c]"
                    >
                      View profile details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="strategy"
          className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
          aria-labelledby="strategy-heading"
        >
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel>Content Strategy</SectionLabel>
              <h2
                id="strategy-heading"
                className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Five main content pillars
              </h2>
              <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {contentPillars.map(([title, description], index) => (
                  <article key={title} className="py-5 pr-3 transition hover:pl-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#ff7a4c]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-sm font-semibold sm:text-base">{title}</h3>
                    </div>
                    <p className="mt-1.5 pl-7 text-xs leading-relaxed text-white/65 sm:text-sm">
                      {description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <SectionLabel>Suggested Rhythm</SectionLabel>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Publishing targets
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-white/55">
                Proposed targets only — not a claim of an existing publishing schedule.
              </p>
              <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <caption className="sr-only">Proposed publishing targets by platform</caption>
                  <tbody className="divide-y divide-white/10">
                    {publishingTargets.map(([platform, target]) => (
                      <tr key={platform}>
                        <th scope="row" className="px-4 py-3.5 font-medium">
                          {platform}
                        </th>
                        <td className="px-4 py-3.5 text-right text-white/70">{target}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section
          id="guidelines"
          className="scroll-mt-20 border-t border-white/10 bg-white/[0.02]"
          aria-labelledby="guidelines-heading"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <div className="grid gap-16 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionLabel>Membership Expectations</SectionLabel>
                <h2
                  id="guidelines-heading"
                  className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  Shared standards
                </h2>
                <ul className="mt-6 space-y-3 text-sm text-white/75">
                  {[
                    "Respect every member.",
                    "Share relevant and constructive information.",
                    "Keep discussions focused on technology and innovation.",
                    "Avoid spam, scams, harassment and unrelated promotions.",
                    "Respect privacy and intellectual property.",
                    "Discuss cybersecurity responsibly and lawfully.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7a4c]"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-7">
                <SectionLabel>Account Directory</SectionLabel>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Account information to complete
                </h2>
                <div className="mt-6 overflow-x-auto rounded-xl border border-white/10 bg-black/50">
                  <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
                    <caption className="sr-only">
                      VEXNOVA LABS community and social account status
                    </caption>
                    <thead className="border-b border-white/10 bg-white/[0.03] text-[11px] uppercase tracking-[0.12em] text-white/50">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-medium">
                          Platform
                        </th>
                        <th scope="col" className="px-4 py-3 font-medium">
                          Official Account Name
                        </th>
                        <th scope="col" className="px-4 py-3 text-right font-medium">
                          Username / Handle
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-white/80">
                      {accountDirectory.map(([platform, name, handle]) => (
                        <tr key={platform}>
                          <th scope="row" className="px-4 py-3 font-medium text-white">
                            {platform}
                          </th>
                          <td className="px-4 py-3">{name}</td>
                          <td
                            className={`px-4 py-3 text-right ${handle === "To be created" ? "text-[#ffb48c]" : "text-white/50"}`}
                          >
                            {handle}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-white/45">
                  All platform descriptions and publishing plans above are proposed content. They do
                  not imply that the accounts, communities, programmes or activities have already
                  been established.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-black" aria-label="Closing statement">
          <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
            <p className="flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff7a4c]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Engineering Intelligence.
            </p>
            <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-4xl">
              Beyond Intelligence. Researching what comes next.
            </p>
          </div>
        </section>
      </main>

      <Footer />
      {profile ? <DetailDialog profile={profile} onClose={() => setActiveProfile(null)} /> : null}
      <div className="sr-only" role="status" aria-live="polite">
        {activeProfile ? `Showing details for ${profile?.title}` : ""}
      </div>
    </div>
  );
}
