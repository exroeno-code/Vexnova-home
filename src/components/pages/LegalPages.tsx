import type { ReactNode } from 'react'

type LegalLayoutProps = {
  title: string
  children: ReactNode
}

function LegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <main className="min-h-screen bg-background px-6 py-16 text-foreground sm:px-8" role="main">
      <article className="mx-auto max-w-3xl">
        <a href="/" className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
          Return to VEXNOVA LABS
        </a>
        <h1 className="mb-3 mt-8 text-4xl font-black sm:text-5xl">{title}</h1>
        <p className="mb-8 text-sm text-muted-foreground">Draft for review · Effective date: [add date before publication]</p>
        <div className="mb-10 rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          This is a working draft. Confirm the bracketed details and the company’s actual practices before publishing it as a final policy.
        </div>
        <div className="space-y-8 leading-relaxed text-foreground/85">{children}</div>
      </article>
    </main>
  )
}

function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-xl font-bold text-foreground">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

export function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>This draft explains how VEXNOVA LABS may handle information when you visit this website, create an account, or contact the business. It reflects the current site features and must be checked against the services and providers used when the site is published.</p>

      <PolicySection title="Information this site handles">
        <p><strong>Account information.</strong> If you register or sign in, Lovable Cloud processes your email address, account identifiers, and authentication session information. You can also save an optional display name in a private account profile. The site offers Google and Lovable sign-in. Those providers may process information under their own privacy notices.</p>
        <p><strong>WhatsApp enquiries.</strong> The contact section opens a WhatsApp conversation. Information is sent to VEXNOVA LABS only if you choose to send a message. WhatsApp and its operator process your use of that service under their own terms and privacy notices.</p>
        <p><strong>Technical information.</strong> Authentication session information may be stored in your browser so the account feature can keep you signed in. The website host and other technical providers may process connection or diagnostic information as part of delivering and securing the site. Confirm the providers and their retention practices before publication: [add hosting and service providers].</p>
      </PolicySection>

      <PolicySection title="How information is used">
        <p>Information may be used to operate and secure the website, create and manage accounts, respond to enquiries you send, provide requested services, and meet legal obligations. Confirm any additional uses before publication.</p>
      </PolicySection>

      <PolicySection title="When information is shared">
        <p>Information may be processed by Lovable Cloud for account, profile, and authentication functions, by Google or Lovable if you choose their sign-in options, and by WhatsApp when you contact the business there. Website hosting and security providers may also process technical information. Add or remove providers to match the live service: [confirm provider list and locations].</p>
        <p>Information may also be disclosed when required by law or when needed to protect the site, its users, or the business.</p>
      </PolicySection>

      <PolicySection title="Retention and security">
        <p>Information is kept for as long as needed for the purposes described above and for applicable legal or business requirements. Set specific retention periods for account records, enquiries, and backups before publication: [add retention periods].</p>
        <p>Reasonable safeguards should be used to protect information. No online service can guarantee that data transmission or storage is completely secure.</p>
      </PolicySection>

      <PolicySection title="Your choices and requests">
        <p>You can choose not to create an account or send an enquiry. You can also request access to, correction of, or deletion of personal information, subject to applicable law and any records the business must retain. Contact VEXNOVA LABS through <a className="underline underline-offset-4 hover:text-foreground" href="https://wa.me/254798303978" target="_blank" rel="noopener noreferrer">WhatsApp</a> or add the official privacy contact here: [add contact email and business address].</p>
      </PolicySection>

      <PolicySection title="Children and external services">
        <p>Confirm the intended age range for this service and add the applicable approach to children’s information before publication: [confirm age policy]. Links to third-party services are governed by the providers’ own terms and privacy notices.</p>
      </PolicySection>

      <PolicySection title="Changes and contact">
        <p>This notice may be updated when the site or its data practices change. The final version should show its effective date. The operating legal entity, privacy contact, and applicable privacy jurisdiction must be confirmed: [add legal entity, address, email, and jurisdiction].</p>
      </PolicySection>
    </LegalLayout>
  )
}

export function TermsOfService() {
  return (
    <LegalLayout title="Terms of Service">
      <p>These draft terms cover use of the VEXNOVA LABS website. Confirm the bracketed business details and have the terms reviewed before publication.</p>

      <PolicySection title="Using this website">
        <p>You may use this website for lawful purposes and to learn about VEXNOVA LABS. Do not interfere with the site, attempt unauthorized access, or use its content in a way that violates another person’s rights or applicable law.</p>
        <p>Website information and service descriptions are general information. They may change and do not guarantee that a service is available, suitable, or offered at a particular time.</p>
      </PolicySection>

      <PolicySection title="Enquiries and service agreements">
        <p>You can contact VEXNOVA LABS through WhatsApp. Sending an enquiry does not by itself create a client relationship or commit either party to a project. Any work should be governed by a separate written agreement or accepted proposal that sets out the scope, fees, timing, responsibilities, and other agreed terms.</p>
      </PolicySection>

      <PolicySection title="Accounts">
        <p>If you create an account, provide accurate information and keep your sign-in details secure. You are responsible for activity carried out through your account, except where applicable law provides otherwise. Contact the business if you believe your account has been accessed without permission.</p>
      </PolicySection>

      <PolicySection title="Website content and third-party services">
        <p>Unless stated otherwise, the website’s text, design, and branding belong to VEXNOVA LABS or its licensors. You may view and use the site for personal, non-commercial purposes. Ask for permission before copying or redistributing its content.</p>
        <p>The site may link to or use services operated by others, including WhatsApp and account sign-in providers. Their services are governed by their own terms, and VEXNOVA LABS does not control their systems.</p>
      </PolicySection>

      <PolicySection title="Availability and liability">
        <p>The website is provided as available. VEXNOVA LABS may update, suspend, or remove site features. To the extent allowed by applicable law, the business is not responsible for indirect or consequential losses arising from use of the website. Nothing in these terms limits a right or liability that cannot legally be limited.</p>
      </PolicySection>

      <PolicySection title="Changes, law, and contact">
        <p>These terms may be updated by posting a new version with its effective date. Confirm the governing law and dispute process before publication: [add jurisdiction and dispute terms].</p>
        <p>The contracting legal entity, registered address, and official contact details must be completed here: [add legal entity, address, and contact email]. You can also contact VEXNOVA LABS through <a className="underline underline-offset-4 hover:text-foreground" href="https://wa.me/254798303978" target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
      </PolicySection>
    </LegalLayout>
  )
}
