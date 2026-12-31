import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  ExternalLink,
  Github,
  Instagram,
  Mail,
  Menu,
  UserRound,
  X,
} from "lucide-react";
import { Footer } from "../Footer";
import teamPortrait from "../../assets/team-leadership.jpg";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/#solutions" },
  { label: "About", href: "/#about" },
  { label: "Team", href: "/team" },
  { label: "Join Us", href: "/work-with-us" },
  { label: "Hire Us", href: "/work-with-us" },
];

type SocialLink = {
  label: string;
  href: string;
  icon: "email" | "instagram" | "github";
};

type TeamMember = {
  id: string;
  name: string;
  role: string;
  website?: string;
  open: boolean;
  badge: string;
  photo?: string;
  paragraphs: string[];
  socials: SocialLink[];
};

const members: TeamMember[] = [
  {
    id: "software-engineer",
    name: "Lead Software Engineer",
    role: "Role Slot · Software Engineering",
    open: true,
    badge: "Open role",
    paragraphs: [
      "This dedicated leadership slot is reserved for a full-stack engineer joining VEXNOVA LABS as the studio grows its client software and commerce work.",
      "Core responsibilities span React, TypeScript, modern web frameworks, API integrations, and maintaining fast, reliable production sites deployed on cloud infrastructure.",
      "Interested in collaborating or taking on future builds? Reach out directly by email or WhatsApp.",
    ],
    socials: [
      {
        label: "Email",
        href: "mailto:vexnovaservice@gmail.com?subject=Lead%20Software%20Engineer%20Role",
        icon: "email",
      },
    ],
  },
  {
    id: "enosh-yeswa",
    name: "Enosh Yeswa",
    role: "Founder & Director",
    website: "https://enoshyblog.vercel.app",
    open: false,
    badge: "Founder",
    photo: teamPortrait,
    paragraphs: [
      "Enosh Yeswa is the founder and director of VEXNOVA LABS, an independent technology studio based in Kakamega, Kenya. He leads product direction, software engineering, and direct client delivery across all five studio divisions.",
      "His work brings together artificial intelligence, software engineering, cybersecurity, automation, and applied research to turn complex technology into practical systems.",
    ],
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/vexnovalabs/", icon: "instagram" },
      { label: "GitHub", href: "https://github.com/exroeno-code", icon: "github" },
      { label: "Email", href: "mailto:vexnovaservice@gmail.com", icon: "email" },
    ],
  },
  {
    id: "ai-automation-lead",
    name: "AI & Automation Lead",
    role: "Role Slot · Intelligent Automation",
    open: true,
    badge: "Open role",
    paragraphs: [
      "This dedicated slot is reserved for an AI and workflow automation specialist supporting client deployments across WhatsApp, email, internal knowledge bases, and document operations.",
      "The role bridges applied business automation with ongoing research into compact, efficient models and practical prompt engineering.",
      "Interested in collaborating or taking on future builds? Reach out directly by email or WhatsApp.",
    ],
    socials: [
      {
        label: "Email",
        href: "mailto:vexnovaservice@gmail.com?subject=AI%20%26%20Automation%20Lead%20Role",
        icon: "email",
      },
    ],
  },
];

function SocialIcon({ icon }: { icon: SocialLink["icon"] }) {
  if (icon === "instagram") return <Instagram size={17} aria-hidden="true" />;
  if (icon === "github") return <Github size={17} aria-hidden="true" />;
  return <Mail size={17} aria-hidden="true" />;
}

export default function TeamPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedMember) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedMember(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      lastTriggerRef.current?.focus();
    };
  }, [selectedMember]);

  const openMember = (member: TeamMember, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedMember(member);
  };

  return (
    <div className="min-h-screen bg-white text-[#0d0f12]">
      <header className="sticky top-0 z-50 border-b border-[#e5e7eb] bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="/"
            className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#0d0f12]"
            aria-label="VEXNOVA LABS home"
          >
            VEXNOVA LABS
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={link.label === "Team" ? "page" : undefined}
                className={`text-[13.5px] font-medium transition-colors hover:text-[#b44318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b44318] ${link.label === "Team" ? "font-semibold text-[#b44318] underline decoration-1 underline-offset-4" : "text-[#3f4652]"}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/account"
              aria-label="Account"
              title="Account"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0d0f12]/15 text-[#0d0f12] transition hover:bg-[#f4f5f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b44318]"
            >
              <UserRound size={19} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button
              type="button"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="team-mobile-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0d0f12] transition hover:bg-[#f4f5f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b44318] md:hidden"
            >
              {isMenuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav
            id="team-mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-[#e5e7eb] bg-white px-5 py-4 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navigationLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={link.label === "Team" ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-[#3f4652] transition hover:bg-[#f4f5f7] hover:text-[#b44318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b44318]"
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
          className="border-b border-[#eceef1] bg-[#f4f5f7] px-5 py-12 text-center sm:px-8 sm:py-14 lg:py-16"
          aria-labelledby="team-page-heading"
        >
          <h1
            id="team-page-heading"
            className="text-4xl font-bold leading-tight tracking-[-0.025em] sm:text-5xl"
          >
            Leadership
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#3f4652] sm:text-base">
            Meet the founder and core leadership roles shaping VEXNOVA LABS.
          </p>
        </section>

        <section
          id="leadership"
          className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
          aria-labelledby="leadership-heading"
        >
          <h2 id="leadership-heading" className="sr-only">
            VEXNOVA LABS leadership team
          </h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-12">
            {members.map((member) => (
              <article key={member.id} className="group">
                <button
                  type="button"
                  onClick={(event) => {
                    if (member.website) {
                      window.location.href = member.website;
                      return;
                    }
                    openMember(member, event.currentTarget);
                  }}
                  className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b44318]"
                  aria-label={`Read bio for ${member.name}`}
                >
                  <div
                    className={`relative flex aspect-[4/4.85] items-center justify-center overflow-hidden rounded-2xl transition duration-200 group-hover:-translate-y-1 group-hover:shadow-[0_18px_36px_rgba(13,15,18,0.1)] ${member.open ? "border-[1.5px] border-dashed border-[#c4cdd6] bg-[#e4e8ec]" : "bg-[#d4dce3]"}`}
                  >
                    {member.photo ? (
                      <img
                        src={member.photo}
                        alt="Enosh Yeswa"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <Code2
                        className="h-14 w-14 text-[#6b7785]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#0d0f12] backdrop-blur-sm">
                      {member.badge}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-[17px] font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-[#b44318]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#6b7280]">{member.role}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#6b7280] underline decoration-[#cbd5e1] underline-offset-4 transition-colors group-hover:text-[#b44318] group-hover:decoration-[#b44318]">
                    Read bio <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section
          id="join"
          className="border-t border-[#e5e7eb] bg-[#fafafa] px-5 py-14 text-center sm:px-8 sm:py-16 lg:py-20"
          aria-labelledby="join-heading"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b44318]">
            Open roles &amp; collaborators
          </p>
          <h2 id="join-heading" className="mt-3 text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
            Building with us?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#3f4652]">
            We&apos;re based in Kakamega, Kenya and welcome skilled engineers, designers, and
            automation specialists interested in collaborating on future VEXNOVA LABS builds.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/254798303978?text=Hi%20VEXNOVA%20LABS%2C%20I%27d%20love%20to%20connect%20about%20joining%20or%20collaborating."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#0d0f12] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b44318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b44318]"
            >
              Message on WhatsApp
            </a>
            <a
              href="mailto:vexnovaservice@gmail.com?subject=Collaborating%20with%20VEXNOVA%20LABS"
              className="inline-flex items-center justify-center rounded-full border border-[#e5e7eb] bg-white px-6 py-3 text-sm font-semibold text-[#0d0f12] transition hover:border-[#b44318] hover:text-[#b44318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b44318]"
            >
              Email vexnovaservice@gmail.com
            </a>
          </div>
        </section>
      </main>

      <Footer />

      {selectedMember && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0d0f12]/55 p-5 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedMember(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="member-dialog-name"
            className="relative grid max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white shadow-[0_28px_70px_rgba(0,0,0,0.24)] sm:grid-cols-[220px_minmax(0,1fr)]"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedMember(null)}
              aria-label="Close biography"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#0d0f12] transition hover:border-[#b44318] hover:text-[#b44318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b44318]"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <div
              className={`flex min-h-52 items-center justify-center bg-[#d4dce3] sm:min-h-64 ${selectedMember.open ? "border-b-[1.5px] border-dashed border-[#c4cdd6] sm:border-b-0 sm:border-r-[1.5px]" : ""}`}
            >
              {selectedMember.photo ? (
                <img
                  src={selectedMember.photo}
                  alt="Enosh Yeswa"
                  className="h-full max-h-80 w-full object-cover object-top"
                />
              ) : (
                <Code2 className="h-14 w-14 text-[#6b7785]" strokeWidth={1.5} aria-hidden="true" />
              )}
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b44318]">
                {selectedMember.role}
              </p>
              <h2 id="member-dialog-name" className="mt-1.5 text-2xl font-bold tracking-[-0.02em]">
                {selectedMember.name}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#3f4652]">
                {selectedMember.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {selectedMember.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] px-3 py-2 text-xs font-semibold text-[#3f4652] transition hover:border-[#b44318] hover:text-[#b44318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b44318]"
                  >
                    <SocialIcon icon={social.icon} />
                    {social.label}
                    {social.href.startsWith("http") && (
                      <ExternalLink size={12} aria-hidden="true" />
                    )}
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#3f4652] transition hover:text-[#b44318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b44318]"
              >
                <ArrowLeft size={15} aria-hidden="true" /> Back to Leadership
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
