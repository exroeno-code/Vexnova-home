import type { ReactNode } from "react";

type LegalLayoutProps = {
  title: string;
  children: ReactNode;
};

const legalLinkClass =
  "underline underline-offset-4 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";
const legalUpdateDate = "16 December 2026";

function LegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <main className="min-h-screen bg-background px-6 py-16 text-foreground" role="main">
      <article className="mx-auto max-w-3xl">
        <a href="/" className={`${legalLinkClass} text-sm text-muted-foreground`}>
          Return to VEXNOVA LABS
        </a>
        <h1 className="mb-3 mt-8 text-4xl font-black sm:text-5xl">{title}</h1>
        <p className="mb-10 text-sm text-muted-foreground">Last updated: {legalUpdateDate}</p>
        <div className="space-y-8 leading-relaxed text-foreground/85">{children}</div>
        <nav
          aria-label="Legal pages"
          className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground"
        >
          <a href="/privacy" className={legalLinkClass}>
            Privacy Policy
          </a>
          <a href="/terms" className={legalLinkClass}>
            Terms of Service
          </a>
        </nav>
      </article>
    </main>
  );
}

function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-xl font-bold text-foreground">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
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
          The account page is a design preview. Its sign-in, registration, and password-reset forms
          are not connected to an account service. Submitting them does not create an account, send
          a sign-in or reset request, or save the entries. Do not enter a real password or sensitive
          information into that preview.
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
          Customer and project records are stored using Supabase and Google Drive. Enosh Yeswa
          currently has access to those records. If team access is added, it will be limited to
          authorized people who need the information for their work.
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
          The website’s account screen is only a preview and does not submit or save the details
          entered there. This does not change how an external service handles information you choose
          to send through that service.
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

      <PolicySection title="Account page preview and external services">
        <p>
          The account page is a design preview only. It does not create an account, sign you in,
          send a password-reset message, or save the information entered. The checkbox on that
          preview does not create a service agreement.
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
