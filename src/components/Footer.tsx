'use client'

import { FaLinkedinIn } from 'react-icons/fa6'
import { SiInstagram, SiWhatsapp, SiX, SiYoutube } from 'react-icons/si'

const confirmedServices = [
  'Computer Setup',
  'Network Installation',
  'Repairs',
  'AI Workflow Audit',
]

const emergingSolutions = [
  'AI & workflow tools',
  'Immersive learning',
  'Digital commerce',
]

const columnHeadingClass = 'mb-4 text-sm font-semibold text-background'
const linkListClass = 'space-y-2 text-sm leading-relaxed text-background/65'
const inactiveSocialClass =
  'flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-background/10'

export function Footer() {
  return (
    <footer id="site-footer" className="relative border-t border-background/10 bg-foreground py-12 text-background sm:py-14 lg:py-16">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-12 xl:grid-cols-[1.25fr_0.8fr_1.15fr_1fr_0.7fr] xl:gap-x-16">
          <section aria-labelledby="footer-brand" className="lg:row-span-2 xl:row-span-1">
            <h2 id="footer-brand" className="font-bagel text-3xl tracking-wider">
              VEXNOVA LABS
            </h2>
            <p className="mt-2 text-sm font-medium tracking-wide text-background/70">
              Useful ideas. Real-world progress.
            </p>
            <address className="mt-5 space-y-2 text-sm not-italic leading-relaxed text-background/70">
              <p><a className="font-semibold text-[#25D366] underline-offset-4 hover:underline" href="https://wa.me/254798303978" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a></p>
            </address>
            <div className="mt-5 flex flex-wrap items-center gap-3" aria-label="Social profiles">
              <a
                href="https://wa.me/254798303978"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#25D366] transition-colors hover:bg-[#25D366]/10"
              >
                <SiWhatsapp size={19} aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/vexnovalabs/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#E4405F] transition-colors hover:bg-[#E4405F]/10"
              >
                <SiInstagram size={19} aria-hidden="true" />
              </a>
              <a
                href="https://x.com/vexnovalabs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                title="X"
                className={`${inactiveSocialClass} text-white`}
              >
                <SiX size={17} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/vexnova-labs-b42b87455/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className={`${inactiveSocialClass} text-[#0A66C2]`}
              >
                <FaLinkedinIn size={18} aria-hidden="true" />
              </a>
              <a
                href="https://www.youtube.com/channel/UC94-DmQUwbBWkqjsHJ2bjCw"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
                className={`${inactiveSocialClass} text-[#FF0033]`}
              >
                <SiYoutube size={20} aria-hidden="true" />
              </a>
            </div>
          </section>

          <nav aria-labelledby="footer-navigation">
            <h3 id="footer-navigation" className={columnHeadingClass}>
              Explore
            </h3>
            <ul className={linkListClass}>
              <li><a href="/#hero" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Home</a></li>
              <li><a href="/#about" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">About</a></li>
              <li><a href="/#services" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Services</a></li>
              <li><a href="/team" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Team</a></li>
              <li><a href="/#contact" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Contact</a></li>
            </ul>
          </nav>

          <section aria-labelledby="footer-confirmed">
            <h3 id="footer-confirmed" className={columnHeadingClass}>
              Available services
            </h3>
            <ul className={linkListClass}>
              {confirmedServices.map((service) => (
                <li key={service}>
                  <a href="/#services" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-emerging">
            <h3 id="footer-emerging" className={columnHeadingClass}>
              Areas we explore
            </h3>
            <a href="/#exploration-heading" className="mb-3 inline-block max-w-xs text-sm leading-relaxed text-background/45 transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              Areas we can scope and develop with you.
            </a>
            <ul className={linkListClass}>
              {emergingSolutions.map((solution) => (
                <li key={solution}>
                  <a href="/#exploration-heading" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                    {solution}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-community">
            <h3 id="footer-community" className={columnHeadingClass}>
              Community
            </h3>
            <ul className={linkListClass}>
              <li><a href="/team" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Creators</a></li>
              <li><a href="/team" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Developers</a></li>
              <li><a href="/team" className="transition-colors hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Businesses</a></li>
            </ul>
          </section>
        </div>

        <div className="mt-12 border-t border-background/15 pt-6 sm:mt-14 sm:pt-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-background/45">© 2026 VEXNOVA LABS. All rights reserved.</p>
            <nav aria-label="Legal information" className="flex items-center gap-6 text-xs text-background/50">
              <a href="/privacy" className="underline-offset-4 transition-colors hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Privacy</a>
              <a href="/terms" className="underline-offset-4 transition-colors hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Terms</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
