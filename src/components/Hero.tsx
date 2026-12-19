"use client";

import { SiteNavbar } from "./SiteNavbar";

export function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-transparent">
      <SiteNavbar isHome />

      {/* Big Studio Title - Lower Left */}
      <div className="absolute bottom-12 left-5 right-5 z-40 sm:left-8 sm:right-8 lg:left-12 lg:right-12">
        <div className="max-w-6xl">
          <h1
            aria-label="Building intelligent systems for a more capable world."
            className="font-sans text-[clamp(1.875rem,3.5vw,3rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white"
          >
            <span className="block">Building intelligent systems</span>
            <span className="block">for a more capable world.</span>
          </h1>
          <p className="mt-4 max-w-5xl text-[clamp(1rem,1.35vw,1.25rem)] font-medium leading-relaxed text-white/90 sm:mt-5 sm:max-w-4xl">
            <span className="block">Technology engineered for progress.</span>
            <span className="mt-2 block">Vexnova Labs develops intelligent software, AI-powered automation, and connected digital systems that help organizations simplify operations, expand their capabilities, and prepare for what's next.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
