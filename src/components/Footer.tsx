"use client";

import { Instagram, Linkedin, Youtube } from "lucide-react";

type BrandIconProps = {
  size?: number;
};

function XBrandIcon({ size = 20 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817-5.963 6.817H1.684l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
    </svg>
  );
}

function WhatsAppBrandIcon({ size = 20 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.52 0 .18 5.34.18 11.9c0 2.1.55 4.15 1.6 5.96L.08 24l6.28-1.64a11.9 11.9 0 0 0 5.72 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.47-8.44ZM12.09 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.23-.37a9.9 9.9 0 0 1-1.52-5.28c0-5.47 4.45-9.92 9.92-9.92a9.85 9.85 0 0 1 7.03 2.92 9.85 9.85 0 0 1 2.9 7.04c0 5.46-4.45 9.91-9.95 9.91Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

const columnHeadingClass = "mb-4 text-sm font-semibold text-background";
const linkListClass = "space-y-2 text-sm leading-relaxed text-background/65";
const inactiveSocialClass =
  "flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-background/10";

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="relative border-t border-background/10 bg-foreground py-12 text-background sm:py-14 lg:py-16"
    >
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-12 lg:gap-y-12">
          <section aria-labelledby="footer-brand">
            <h2
              id="footer-brand"
              className="whitespace-nowrap font-bagel text-[clamp(1.25rem,2vw,1.875rem)] tracking-wider"
            >
              VEXNOVA LABS
            </h2>
            <p className="mt-2 text-sm font-medium tracking-wide text-background/70">
              Useful ideas. Real-world progress.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3" aria-label="Social profiles">
              <a
                href="https://wa.me/254798303978"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#25D366] transition-colors hover:bg-[#25D366]/10"
              >
                <WhatsAppBrandIcon size={19} />
              </a>
              <a
                href="https://www.instagram.com/vexnovalabs/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#E4405F] transition-colors hover:bg-[#E4405F]/10"
              >
                <Instagram size={19} aria-hidden="true" />
              </a>
              <a
                href="https://x.com/vexnovalabs"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                title="X"
                className={`${inactiveSocialClass} text-white`}
              >
                <XBrandIcon size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/vexnova-labs-b42b87455/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className={`${inactiveSocialClass} text-[#0A66C2]`}
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a
                href="https://www.youtube.com/channel/UC94-DmQUwbBWkqjsHJ2bjCw"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
                className={`${inactiveSocialClass} text-[#FF0033]`}
              >
                <Youtube size={20} aria-hidden="true" />
              </a>
            </div>
          </section>

          <nav aria-labelledby="footer-capabilities">
            <h3 id="footer-capabilities" className={columnHeadingClass}>
              Capabilities
            </h3>
            <ul className={linkListClass}>
              <li>
                <a href="/solutions" className="transition-colors hover:text-background">
                  AI &amp; Intelligent Systems
                </a>
              </li>
              <li>
                <a href="/solutions" className="transition-colors hover:text-background">
                  Trading &amp; Fintech
                </a>
              </li>
              <li>
                <a href="/solutions" className="transition-colors hover:text-background">
                  Software Engineering
                </a>
              </li>
              <li>
                <a href="/solutions" className="transition-colors hover:text-background">
                  Cybersecurity
                </a>
              </li>
              <li>
                <a href="/solutions" className="transition-colors hover:text-background">
                  Automation &amp; Research
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-explore">
            <h3 id="footer-explore" className={columnHeadingClass}>
              Explore
            </h3>
            <ul className={linkListClass}>
              <li>
                <a href="/#hero" className="transition-colors hover:text-background">
                  Home
                </a>
              </li>
              <li>
                <a href="/#about" className="transition-colors hover:text-background">
                  About VEXNOVA
                </a>
              </li>
              <li>
                <a href="/#exploration-heading" className="transition-colors hover:text-background">
                  Research
                </a>
              </li>
              <li>
                <a href="/#solutions" className="transition-colors hover:text-background">
                  Solutions
                </a>
              </li>
              <li>
                <a href="/#team" className="transition-colors hover:text-background">
                  Team
                </a>
              </li>
              <li>
                <a href="/work-with-us" className="transition-colors hover:text-background">
                  Hire Us
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-community">
            <h3 id="footer-community" className={columnHeadingClass}>
              Community
            </h3>
            <ul className={linkListClass}>
              <li>
                <a href="/community" className="transition-colors hover:text-background">
                  Community
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-company">
            <h3 id="footer-company" className={columnHeadingClass}>
              Company
            </h3>
            <ul className={linkListClass}>
              <li>
                <a href="/#about" className="transition-colors hover:text-background">
                  About VEXNOVA
                </a>
              </li>
              <li>
                <a href="/mission-vision" className="transition-colors hover:text-background">
                  Mission &amp; Vision
                </a>
              </li>
              <li>
                <a href="/team" className="transition-colors hover:text-background">
                  Team
                </a>
              </li>
              <li>
                <a href="/work-with-us" className="transition-colors hover:text-background">
                  Work With Us
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-resources">
            <h3 id="footer-resources" className={columnHeadingClass}>
              Resources
            </h3>
            <ul className={linkListClass}>
              <li>
                <a href="/#exploration-heading" className="transition-colors hover:text-background">
                  Research
                </a>
              </li>
              <li>
                <a href="/solutions" className="transition-colors hover:text-background">
                  Solutions
                </a>
              </li>
              <li>
                <a href="/community" className="transition-colors hover:text-background">
                  Community
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-background/15 pt-6 sm:mt-14 sm:pt-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-background/50">© 2026 VEXNOVA LABS. All rights reserved.</p>
            <nav
              aria-label="Legal information"
              className="flex items-center gap-6 text-xs text-background/50"
            >
              <a
                href="/privacy"
                className="underline-offset-4 transition-colors hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="underline-offset-4 transition-colors hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Terms of Use
              </a>
              <a
                href="/account"
                className="underline-offset-4 transition-colors hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Account
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
