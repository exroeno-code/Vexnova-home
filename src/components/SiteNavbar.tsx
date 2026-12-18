"use client";

import { Menu, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";

const navigationItems = [
  { label: "Home", section: "hero" },
  { label: "Solutions", section: "solutions" },
  { label: "About", section: "about" },
  { label: "Team", section: "team" },
  { label: "Hire Us", section: "work-with-us" },
];

type SiteNavbarProps = {
  isHome?: boolean;
  forceSolid?: boolean;
};

export function SiteNavbar({ isHome = false, forceSolid = false }: SiteNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const hasSolidBackground = forceSolid || isScrolled;
  const navText = hasSolidBackground ? "text-hero-nav-foreground" : "text-white";
  const navHover = hasSolidBackground ? "hover:text-hero-nav-foreground/70" : "hover:text-white/70";
  const hrefForSection = (section: string) => section === "work-with-us" ? "/work-with-us" : `${isHome ? "" : "/"}#${section}`;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    };
    if (isMobileMenuOpen) window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobileMenuOpen]);

  return (
    <>
      <>
        <nav
          className="fixed left-0 right-0 top-0 z-[110] w-full"
          aria-label="Main navigation"
        >
          <div
            className={`flex h-16 w-full items-center border-b px-[clamp(1.25rem,5vw,4.5rem)] transition-colors duration-300 ${hasSolidBackground ? "border-black/10 bg-hero-nav-bg shadow-sm" : "border-white/20 bg-transparent shadow-none"}`}
          >
            <div className="flex w-full items-center justify-between gap-3">
              <a
                href={hrefForSection("hero")}
                aria-label="VEXNOVA LABS home"
                className="flex shrink-0 cursor-pointer items-center rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-hero-accent"
              >
                <span className={`font-bagel ${navText} text-base tracking-wide sm:text-lg`}>
                  VEXNOVA LABS
                </span>
              </a>

              <div className="hidden items-center space-x-8 md:flex">
                {navigationItems.map(({ label, section }) => (
                  <a
                    key={label}
                    href={hrefForSection(section)}
                    className={`${navText} ${navHover} gentle-animation font-medium hover:scale-105`}
                  >
                    {label}
                  </a>
                ))}
              </div>

              <div className="relative flex items-center gap-2 sm:gap-3">
                <a
                  href="/team"
                  className="hidden h-10 items-center justify-center whitespace-nowrap rounded-full bg-hero-accent px-5 text-sm font-semibold text-white transition hover:brightness-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-hero-accent focus-visible:ring-offset-2 md:inline-flex"
                >
                  Join Us
                </a>
                <a
                  href="/account"
                  aria-label="Account"
                  title="Account"
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${navText} transition ${navHover} focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-hero-accent`}
                >
                  <UserRound className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                  aria-expanded={isMobileMenuOpen}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className={`relative z-[120] cursor-pointer rounded-full border-0 bg-transparent p-3 shadow-none backdrop-filter-none ${navText} ${hasSolidBackground ? "hover:bg-black/5 active:bg-black/10" : "hover:bg-white/10 active:bg-white/15"} gentle-animation focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-hero-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white md:hidden`}
                >
                  {isMobileMenuOpen ? (
                    <X className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>

        {isMobileMenuOpen ? (
          <>
            <button
              type="button"
              aria-label="Close navigation menu"
              className="fixed inset-0 z-[80] cursor-pointer bg-black/50 backdrop-blur-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div
              className="mobile-menu-panel pointer-events-auto fixed right-0 top-0 z-[90] h-full w-72 max-w-[85vw] border-l border-black/10 bg-white shadow-2xl md:hidden"
              role="navigation"
              aria-label="Mobile navigation"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex h-full flex-col">
                <div className="flex justify-end p-4">
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="gentle-animation cursor-pointer rounded-full p-3 text-hero-nav-foreground hover:bg-black/5 active:bg-black/10"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex h-full flex-col px-6 pb-6">
                  <div className="flex flex-col space-y-4 text-hero-nav-foreground">
                    {navigationItems.map(({ label, section }) => (
                      <a
                        key={label}
                        href={hrefForSection(section)}
                        className="mobile-menu-link gentle-animation rounded-lg px-4 py-3 text-lg font-medium hover:bg-black/5 hover:text-hero-nav-foreground/70 active:bg-black/10"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {label}
                      </a>
                    ))}
                  </div>

                  <a
                    href="/team"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-hero-accent px-6 py-3 font-semibold text-white transition hover:brightness-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-hero-accent focus-visible:ring-offset-2 active:brightness-90"
                  >
                    Join Us
                  </a>

                  <button
                    onClick={() => {
                      if (isHome) {
                        document
                          .getElementById("solutions")
                          ?.scrollIntoView({ behavior: "smooth" });
                      } else {
                        window.location.assign("/#solutions");
                      }
                      setIsMobileMenuOpen(false);
                    }}
                    className="gentle-animation mt-3 cursor-pointer rounded-full bg-hero-accent px-6 py-3 font-semibold text-white hover:brightness-95 active:brightness-90"
                  >
                    Explore Solutions
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </>
    </>
  );
}
