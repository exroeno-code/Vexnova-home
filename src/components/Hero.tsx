"use client";

import { LazyMotion, m as motion } from "framer-motion";
import { Menu, UserRound, X } from "lucide-react";
import { useState, useEffect } from "react";

const loadMotionFeatures = () =>
  import("./heroMotionFeatures").then(({ default: features }) => features);

export function Hero() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navText = isScrolled ? "text-hero-nav-foreground" : "text-white";
  const navHover = isScrolled ? "hover:text-hero-nav-foreground/70" : "hover:text-white/70";

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50); // Show background after 50px scroll
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle body scroll lock when mobile menu is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      window.addEventListener("scroll", handleScroll);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMobileMenuOpen]);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <div className="relative h-screen w-full overflow-hidden bg-transparent">
        {/* Full-Width Navbar */}
        <motion.nav
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="fixed top-0 left-0 right-0 w-full z-[110]"
        >
          <div
            className={`flex h-16 w-full items-center border-b px-[clamp(1.25rem,5vw,4.5rem)] transition-colors duration-300 ${isScrolled ? "border-black/10 bg-hero-nav-bg shadow-sm" : "border-white/20 bg-transparent shadow-none"}`}
          >
            <div className="flex w-full items-center justify-between">
              {/* Logo */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center cursor-pointer"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <span className={`font-bagel ${navText} text-base sm:text-lg tracking-wide`}>
                  VEXNOVA LABS
                </span>
              </motion.div>

              {/* Navigation Menu */}
              <div className="hidden md:flex items-center space-x-8">
                <a
                  href="#hero"
                  className={`${navText} ${navHover} font-medium gentle-animation hover:scale-105`}
                >
                  Home
                </a>
                <a
                  href="#solutions"
                  className={`${navText} ${navHover} font-medium gentle-animation hover:scale-105`}
                >
                  Solutions
                </a>
                <a
                  href="#about"
                  className={`${navText} ${navHover} font-medium gentle-animation hover:scale-105`}
                >
                  About
                </a>
                <a
                  href="#team"
                  className={`${navText} ${navHover} font-medium gentle-animation hover:scale-105`}
                >
                  Team
                </a>
                <a
                  href="#team"
                  className={`${navText} ${navHover} font-medium gentle-animation hover:scale-105`}
                >
                  Join us
                </a>
                <a
                  href="#contact"
                  className={`${navText} ${navHover} font-medium gentle-animation hover:scale-105`}
                >
                  Work with us
                </a>
              </div>

              {/* Right Side - Video Controls + CTA + Mobile Menu */}
              <div className="flex items-center gap-2 sm:gap-3 relative">
                <a
                  href="/account"
                  aria-label="Account"
                  title="Account"
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${navText} transition ${navHover} focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-hero-accent`}
                >
                  <UserRound className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </a>

                {/* Mobile Hamburger Menu Button */}
                <button
                  type="button"
                  aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                  aria-expanded={isMobileMenuOpen}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className={`md:hidden border-0 bg-transparent p-3 rounded-full ${navText} shadow-none backdrop-filter-none ${isScrolled ? "hover:bg-black/5 active:bg-black/10" : "hover:bg-white/10 active:bg-white/15"} focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-hero-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white gentle-animation cursor-pointer z-[120] relative`}
                >
                  {isMobileMenuOpen ? (
                    <X className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Menu className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.nav>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-md z-[80] cursor-pointer"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Mobile Menu Panel */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="md:hidden fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-white border-l border-black/10 shadow-2xl z-[90] mobile-menu-panel pointer-events-auto"
            role="navigation"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col h-full">
              {/* Close Button at the top */}
              <div className="flex justify-end p-4">
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-3 rounded-full text-hero-nav-foreground hover:bg-black/5 active:bg-black/10 gentle-animation cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col px-6 pb-6 h-full">
                {/* Mobile Navigation Links */}
                <div className="flex flex-col space-y-4 text-hero-nav-foreground">
                  <a
                    href="#hero"
                    className="mobile-menu-link px-4 py-3 hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </a>
                  <a
                    href="#solutions"
                    className="mobile-menu-link px-4 py-3 hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Solutions
                  </a>
                  <a
                    href="#about"
                    className="mobile-menu-link px-4 py-3 hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    About
                  </a>
                  <a
                    href="#team"
                    className="mobile-menu-link px-4 py-3 hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Team
                  </a>
                  <a
                    href="#team"
                    className="mobile-menu-link px-4 py-3 hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Join us
                  </a>
                  <a
                    href="#contact"
                    className="mobile-menu-link px-4 py-3 hover:text-hero-nav-foreground/70 hover:bg-black/5 rounded-lg gentle-animation font-medium text-lg active:bg-black/10"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Work with us
                  </a>
                </div>

                {/* Mobile CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const contactSection = document.getElementById("solutions");
                    contactSection?.scrollIntoView({ behavior: "smooth" });
                    setIsMobileMenuOpen(false);
                  }}
                  className="bg-hero-accent text-white font-semibold px-6 py-3 rounded-full hover:brightness-95 active:brightness-90 gentle-animation mt-8 cursor-pointer"
                >
                  Explore Solutions
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Big Studio Title - Lower Left */}
        <div className="absolute bottom-12 left-5 right-5 z-40 sm:left-8 sm:right-8 lg:left-12 lg:right-12">
          <div className="max-w-6xl">
            <h1
              aria-label="VEXNOVA LABS"
              className="font-sans text-[clamp(1.875rem,3.5vw,3rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white"
            >
              <span className="block">VEXNOVA LABS</span>
            </h1>
            <p className="mt-4 max-w-5xl text-[clamp(1rem,1.35vw,1.25rem)] font-medium leading-relaxed text-white/90 sm:mt-5 sm:max-w-4xl">
              To help organizations in Kenya and beyond work smarter, operate stronger, and grow
              with confidence through practical AI, intelligent automation, reliable IT
              infrastructure, and dependable technology services.
            </p>
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}
