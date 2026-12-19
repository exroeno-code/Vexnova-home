import { useEffect, useRef, type ReactNode } from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Footer } from "@/components/Footer";
import { SiteNavbar } from "@/components/SiteNavbar";

type LegalLayoutProps = {
  title: string;
  children: ReactNode;
  heroVideo?: boolean;
};

const legalLinkClass =
  "underline decoration-[#D4A017]/60 underline-offset-4 transition-colors hover:text-[#9a7100] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A017]";
const legalUpdateDate = "18 December 2026";

const privacyContents = [
  ["information-we-receive", "Information we receive"],
  ["how-we-use-information", "How we use information"],
  ["storage-access-and-service-providers", "Storage and providers"],
  ["retention-and-security", "Retention and security"],
  ["your-privacy-rights-and-requests", "Your privacy rights"],
  ["technical-operation-and-external-services", "Technical operation"],
  ["changes-and-contact", "Changes and contact"],
] as const;

function LegalLayout({ title, children, heroVideo = false }: LegalLayoutProps) {
  const backgroundVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!heroVideo) return;
    const video = backgroundVideoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (motionPreference.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => undefined);
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    return () => motionPreference.removeEventListener("change", syncPlayback);
  }, [heroVideo]);

  return (
    <>
      <main className="min-h-screen bg-[#f4f6f4] text-[#111714]">
        {heroVideo ? (
          <>
            <SiteNavbar />
            <section className="relative isolate min-h-[430px] overflow-hidden bg-[#07110f] text-white sm:min-h-[490px]">
              <video
                ref={backgroundVideoRef}
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
                muted
                loop
                playsInline
                preload="none"
                poster="/hero-poster.webp"
              >
                <source src="/hero-high.mp4" type="video/mp4" media="(min-width: 768px)" />
                <source src="/hero-mobile.mp4" type="video/mp4" />
              </video>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(3,10,9,0.88)_0%,rgba(3,10,9,0.68)_48%,rgba(3,10,9,0.32)_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110f]/85 via-transparent to-black/25"
              />
              <div className="relative z-10 mx-auto flex min-h-[360px] max-w-7xl items-end px-5 pb-12 pt-20 sm:min-h-[400px] sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
                <div className="max-w-3xl">
                  <h1 className="text-balance text-5xl font-black tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
                    {title}
                  </h1>
                </div>
              </div>
            </section>
          </>
        ) : null}

        <div
          className={`mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-14 ${heroVideo ? "lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:items-start lg:gap-12" : ""}`}
        >
          {heroVideo ? (
            <aside className="mb-8 lg:sticky lg:top-8 lg:mb-0">
              <div className="rounded-[24px] border border-[#e2e7e3] bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.04)]">
                <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#78817b]">
                  On this page
                </p>
                <nav aria-label="Privacy policy sections">
                  <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
                    {privacyContents.map(([id, label]) => (
                      <li key={id}>
                        <a
                          href={`#${id}`}
                          className="group flex min-h-10 items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#59625c] transition hover:bg-[#f4f6f4] hover:text-[#111714] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A017]"
                        >
                          <span>{label}</span>
                          <span className="text-[#a8b0aa] transition group-hover:text-[#a77b05]">
                            ↗
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="mt-5 border-t border-[#e9edea] pt-5">
                  <p className="text-sm font-semibold text-[#1b241e]">Have a privacy request?</p>
                  <p className="mt-1 text-xs leading-5 text-[#717a74]">
                    Contact us using the details in the final section.
                  </p>
                </div>
              </div>
            </aside>
          ) : null}

          <article className="min-w-0">
            {!heroVideo ? (
              <header className="mb-10 border-b border-[#dfe4e0] pb-8">
                <a href="/" className={`${legalLinkClass} text-sm font-medium text-[#68716b]`}>
                  Return to VEXNOVA LABS
                </a>
                <h1 className="mb-3 mt-8 text-4xl font-black tracking-tight sm:text-5xl">
                  {title}
                </h1>
                <p className="text-sm text-[#737c76]">Last updated: {legalUpdateDate}</p>
              </header>
            ) : null}
            <div
              className={`leading-relaxed text-[#48524b] ${heroVideo ? "space-y-5" : "space-y-8"}`}
            >
              {children}
            </div>
            <nav
              aria-label="Legal pages"
              className="mt-10 flex flex-col gap-4 rounded-[24px] border border-[#e0e6e1] bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.035)] sm:flex-row sm:items-center sm:justify-between sm:px-7"
            >
              <div>
                <p className="text-sm font-bold text-[#1b241e]">More from VEXNOVA LABS</p>
                <p className="mt-1 text-xs text-[#717a74]">Review the related legal information.</p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm font-semibold">
                <a
                  href="/privacy"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#dfe4e0] px-4 text-[#48524b] transition hover:border-[#c6a039] hover:text-[#111714] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A017]"
                >
                  Privacy Policy <ArrowUpRight aria-hidden="true" size={15} />
                </a>
                <a
                  href="/terms"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#dfe4e0] px-4 text-[#48524b] transition hover:border-[#c6a039] hover:text-[#111714] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A017]"
                >
                  Terms of Service <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              </div>
            </nav>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}

function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  const id = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return (
    <section
      id={id}
      className="scroll-mt-8 rounded-[24px] border border-[#e2e7e3] bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.035)] sm:rounded-[28px] sm:p-8"
    >
      <div className="mb-5 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f7f2df] text-[#a77b05]"
        >
          <ShieldCheck size={18} />
        </span>
        <h2 className="text-xl font-bold tracking-tight text-[#18211b] sm:text-2xl">{title}</h2>
      </div>
      <div className="space-y-4 text-[15px] leading-7 text-[#59625c] [&_a]:font-medium [&_a]:text-[#36443a] sm:text-base sm:leading-8">
        {children}
      </div>
    </section>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" heroVideo>
      <p className="rounded-[24px] border border-[#e2e7e3] bg-[#fbfcfb] px-6 py-5 text-[15px] leading-7 text-[#59625c] sm:px-8 sm:py-6 sm:text-base sm:leading-8">
        This notice explains how VEXNOVA LABS, operated by Enosh Yeswa, handles personal information
        when you visit this website, contact us, or ask about our services. VEXNOVA LABS is the
        business-facing name used for those services.
      </p>

      <PolicySection title="Information we receive">
        <p>
          The website contact buttons open WhatsApp. We receive information only if you choose to
          send a message. That message may include your name, phone number, selected service,
          project details, or files you choose to share.
        </p>
        <p>
          For service enquiries and client work, we handle selected services, relevant project
          details and files, and related contact and billing information that you provide or that is
          needed to deliver the requested work.
        </p>
        <p>
          If you choose to use the account page, Supabase Authentication processes the email address
          and sign-in information needed for Google sign-in or a passwordless email sign-in link.
          Google may also process the authentication request under its own privacy terms. A signed-in
          visitor may save a display name to their VEXNOVA LABS profile. The account experience does
          not ask you to create or store a password on this website.
        </p>
        <p>
          Systems that deliver and secure the website may process basic technical connection
          information, such as your IP address, browser or device details, and the page requested.
          If an application error is reported from an editor preview, the editor’s error-reporting
          hook may receive the error message, available stack trace, and page path for debugging.
        </p>
      </PolicySection>

      <PolicySection title="How we use information">
        <p>
          We use information to respond to enquiries, prepare quotations, provide and support
          requested services, communicate about projects, manage billing and business records, and
          meet applicable legal, tax, and accounting obligations.
        </p>
        <p>
          Please share only information relevant to your enquiry or project. Avoid sending sensitive
          personal information in a general enquiry unless we have discussed why it is needed.
        </p>
      </PolicySection>

      <PolicySection title="Storage, access, and service providers">
        <p>
          Account authentication and profile display names are stored or processed through Supabase.
          The profile table uses row-level security so an authenticated visitor can read and update
          only their own profile row. Customer and project records are also stored using Supabase
          and Google Drive. Enosh Yeswa currently has access to those records. If team access is
          added, it will be limited to authorized people who need the information for their work.
        </p>
        <p>
          If you contact us through WhatsApp, WhatsApp processes your use of that service under its
          own privacy policy. The bank, M-Pesa provider, or other payment provider identified for a
          project may process information needed to complete a payment. Website hosting and network
          providers may process technical connection information to deliver and protect the site.
        </p>
        <p>
          Supabase and Google services may process information outside Kenya and may use their own
          service providers. The applicable locations depend on the provider and the relevant
          project or account settings. See the providers’ current information for their processing
          terms and subprocessors:{" "}
          <a
            className={legalLinkClass}
            href="https://supabase.com/legal/customer-resources/data-processing-addendum"
            target="_blank"
            rel="noopener noreferrer"
          >
            Supabase data processing terms
          </a>
          ,{" "}
          <a
            className={legalLinkClass}
            href="https://supabase.com/legal/customer-resources/subprocessor-list"
            target="_blank"
            rel="noopener noreferrer"
          >
            Supabase subprocessors
          </a>
          ,{" "}
          <a
            className={legalLinkClass}
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Privacy Policy
          </a>
          , and{" "}
          <a
            className={legalLinkClass}
            href="https://www.whatsapp.com/legal/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Privacy Policy
          </a>
          .
        </p>
        <p>
          We may also disclose information when required by law or when reasonably needed to
          establish, exercise, or defend a legal claim.
        </p>
      </PolicySection>

      <PolicySection title="Retention and security">
        <p>
          We keep client information during an active client relationship. After it ends, we keep
          information only as needed for support or for legal, tax, or accounting requirements. We
          securely delete information when it is no longer needed for those purposes.
        </p>
        <p>
          Business access to client records is currently limited to the operator. Any later team
          access will be limited to authorized people who need it for assigned work.
          Provider-specific security controls and storage settings are governed by the relevant
          service and account configuration.
        </p>
      </PolicySection>

      <PolicySection title="Your privacy rights and requests">
        <p>
          Depending on the circumstances, Kenyan law gives you rights to be informed about your
          information, access it, object to processing, request correction or erasure, and request
          data portability. Where processing is based on your consent, you may withdraw it. Some
          rights are subject to lawful exceptions, including records that must be retained.
        </p>
        <p>
          To make a privacy request, contact us by email or phone using the details below. Tell us
          what information or project the request concerns and what action you are seeking. We may
          ask for information to confirm your identity, and we will respond as required by
          applicable law.
        </p>
        <p>
          You may also lodge a complaint with the{" "}
          <a
            className={legalLinkClass}
            href="https://www.odpc.go.ke/file-a-complaint/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Office of the Data Protection Commissioner
          </a>
          .
        </p>
      </PolicySection>

      <PolicySection title="Technical operation and external services">
        <p>
          The website application code does not include analytics or advertising integrations.
          Hosting or runtime settings may separately generate technical logs or set technical
          cookies; those settings depend on the production deployment. When you open WhatsApp or
          another external service, that provider’s own privacy notice and settings apply.
        </p>
        <p>
          The website’s account screen supports Google sign-in and passwordless email sign-in links
          through Supabase Authentication. A signed-in visitor may save a display name to their
          private VEXNOVA LABS profile. This does not change how an external service handles
          information you choose to send through that service.
        </p>
      </PolicySection>

      <PolicySection title="Changes and contact">
        <p>
          We may update this notice when the website or our information-handling practices change.
          The latest version will show its update date.
        </p>
        <p>
          For privacy questions or requests, contact VEXNOVA LABS, operated by Enosh Yeswa, at{" "}
          <a className={legalLinkClass} href="mailto:vexnovaservice@gmail.com">
            vexnovaservice@gmail.com
          </a>{" "}
          or{" "}
          <a className={legalLinkClass} href="mailto:labsvexnova@gmail.com">
            labsvexnova@gmail.com
          </a>
          . You may also call or message{" "}
          <a className={legalLinkClass} href="tel:+254798303978">
            +254 798 303 978
          </a>{" "}
          or{" "}
          <a
            className={legalLinkClass}
            href="https://wa.me/254798303978"
            target="_blank"
            rel="noopener noreferrer"
          >
            contact us on WhatsApp
          </a>
          .
        </p>
      </PolicySection>
    </LegalLayout>
  );
}

export function TermsOfService() {
  return (
    <LegalLayout title="Terms of Service">
      <p>
        These terms cover use of the VEXNOVA LABS website. VEXNOVA LABS is operated by Enosh Yeswa.
        The site provides general information and a way to make enquiries; it does not take service
        orders or payments online.
      </p>

      <PolicySection title="Using this website">
        <p>
          You may use the website for lawful purposes. Do not interfere with its operation or
          security, attempt unauthorized access, or use website content in a way that violates
          another person’s rights or applicable law.
        </p>
        <p>
          Website descriptions are general information. They do not guarantee that a particular
          service is available, suitable, or offered at a particular time. Services are available in
          Kenya and beyond, and some are provided only on enquiry. On-site work outside Kakamega may
          be arranged by appointment depending on location. Any travel or equipment-delivery charge
          will be quoted separately and requires your approval before it is incurred.
        </p>
      </PolicySection>

      <PolicySection title="Enquiries and project agreements">
        <p>
          Sending an enquiry or visiting the website does not by itself create a client relationship
          or require either party to proceed with a project. Work begins under a written quotation,
          proposal, or service agreement accepted by both parties.
        </p>
        <p>
          The accepted project document sets out the agreed scope, deliverables, fees and currency,
          payment schedule, timing, responsibilities, and any applicable cancellation, correction,
          warranty, support, travel, or equipment-delivery terms. A project change must be described
          in writing, including its cost and schedule impact, and approved before the additional
          work begins.
        </p>
        <p>
          Project terms remain subject to mandatory rights and remedies under applicable law.
          Nothing in these website terms is a blanket waiver of consumer or other rights that cannot
          lawfully be excluded.
        </p>
      </PolicySection>

      <PolicySection title="Account page and external services">
        <p>
          The account page allows Google sign-in or a passwordless email sign-in link through
          Supabase Authentication. A new visitor may create an account through the same email-link
          flow, and a signed-in visitor may save a display name. This account feature does not create
          a service agreement or take project orders or payments.
        </p>
        <p>
          This website links to services operated by others, including WhatsApp. Those services are
          governed by their providers’ terms and privacy notices. VEXNOVA LABS does not control
          their systems.
        </p>
      </PolicySection>

      <PolicySection title="Website materials, availability, and changes">
        <p>
          Do not copy or reuse website materials in a way that infringes intellectual-property or
          other rights. Rights in third-party materials remain with their respective owners.
        </p>
        <p>
          We may update, suspend, or remove website content or features. We aim to keep the website
          useful, but do not promise uninterrupted or error-free access. Nothing in these terms
          limits a liability or right that applicable law does not allow to be limited.
        </p>
        <p>
          We may update these terms by posting a revised version with a new update date. A later
          website update does not change a project agreement already accepted by both parties unless
          they agree to the change in writing or applicable law requires otherwise.
        </p>
      </PolicySection>

      <PolicySection title="Contact">
        <p>
          Contact VEXNOVA LABS, operated by Enosh Yeswa, at{" "}
          <a className={legalLinkClass} href="mailto:vexnovaservice@gmail.com">
            vexnovaservice@gmail.com
          </a>{" "}
          or{" "}
          <a className={legalLinkClass} href="mailto:labsvexnova@gmail.com">
            labsvexnova@gmail.com
          </a>
          . You may also call or message{" "}
          <a className={legalLinkClass} href="tel:+254798303978">
            +254 798 303 978
          </a>{" "}
          or{" "}
          <a
            className={legalLinkClass}
            href="https://wa.me/254798303978"
            target="_blank"
            rel="noopener noreferrer"
          >
            contact us on WhatsApp
          </a>
          .
        </p>
        <p>Business hours are Monday to Friday, 9:00 a.m. to 5:00 p.m. East Africa Time.</p>
      </PolicySection>
    </LegalLayout>
  );
}
